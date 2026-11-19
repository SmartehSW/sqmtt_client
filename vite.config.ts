import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { VitePWA } from "vite-plugin-pwa";
// import fs from "fs";

// https://vitejs.dev/config/
export default defineConfig({
    base: "./",
    define: {
        __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
    },
    build: {
        rollupOptions: {
            output: {
                // Split the heavy vendors so a redeploy only invalidates the
                // chunks that changed and the browser downloads them in
                // parallel. `@babel/standalone` is its own chunk because it is
                // imported on demand when a custom JSX dashboard is compiled.
                manualChunks(id: string) {
                    if (!id.includes("node_modules")) return undefined;
                    if (id.includes("@babel/standalone")) return "babel";
                    if (id.includes("antd") || id.includes("@ant-design"))
                        return "antd";
                    if (id.includes("victory") || id.includes("d3-"))
                        return "charts";
                    if (id.includes("@fortawesome")) return "icons";
                    if (id.includes("mqtt")) return "mqtt";
                    if (
                        id.includes("node_modules/react") ||
                        id.includes("node_modules/scheduler") ||
                        id.includes("react-redux") ||
                        id.includes("@reduxjs/toolkit") ||
                        id.includes("@dnd-kit")
                    )
                        return "react";
                    return "vendor";
                },
            },
        },
    },
    server: {
        host: true,
        port: 5173,
        strictPort: true,
        // https: {
        //     key: fs.readFileSync("./cert/server.pem"),
        //     cert: fs.readFileSync("./cert/server.pem"),
        // },
    },
    plugins: [
        react(),
        svgr(),
        VitePWA({
            workbox: {
                globPatterns: [
                    "**/*.{js,css,html,ico,png,jpg,jpeg,svg,webp,wav,mp3,gltf,bin,eot,ttf,woff,woff2,txt,json}",
                ],
                // The Babel chunk is only needed to compile a custom JSX
                // dashboard; precaching it would download 3 MB on every
                // install just to sit unused.
                globIgnores: ["**/babel-*.js"],
                maximumFileSizeToCacheInBytes: 25097152,
            },
            includeAssets: ["**/*"],
            manifest: {
                name: "SmartehMqtt",
                short_name: "SmartehMqtt",
                description: "SmartehMqtt MQTT Dashboard",
                theme_color: "#001528",
                icons: [
                    {
                        src: "favicon-96x96.png",
                        sizes: "96x96",
                        type: "image/png",
                    },
                    {
                        src: "web-app-manifest-192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                    },
                    {
                        src: "apple-touch-icon.png",
                        sizes: "180x180",
                        type: "image/png",
                    },
                    {
                        src: "web-app-manifest-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                    },
                ],
            },
        }),
    ],
});
