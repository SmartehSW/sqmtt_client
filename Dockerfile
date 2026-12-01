# Stage 1: Build
# Keep in sync with .github/workflows/ci.yml (node-version 24). Node 20 is end
# of life; Vite 6 supports Node 22 and newer.
FROM node:24-alpine AS builder

WORKDIR /app

# Build-time configuration (Vite inlines these). Defaults match the hosted
# deployment: connect form first, ticket endpoint on the dashboard origin.
ARG VITE_MYH_APPMODE=STANDARD
ARG VITE_SMARTEH_MQTT_API=/dashboard/api/mqtt/credentials
ENV VITE_MYH_APPMODE=${VITE_MYH_APPMODE} \
    VITE_SMARTEH_MQTT_API=${VITE_SMARTEH_MQTT_API}

# Install dependencies
COPY package*.json ./
RUN npm ci --legacy-peer-deps

# Copy all source code
COPY . .

# Build the app
RUN npm run build

# Stage 2: Serve
# Pinned: nginx:stable-alpine floats to whatever upstream calls stable.
FROM nginx:1.27.5-alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

# Serve probe: nginx answers /healthz from the SPA config above.
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 CMD wget -q --spider http://127.0.0.1/healthz || exit 1
