# Stage 1: Build
FROM node:20-alpine AS builder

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
FROM nginx:stable-alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
