import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

// https://vitejs.dev/config/
// No vite-plugin-pwa: a Workbox precache filled Chrome Cache Storage and
// left the origin LevelDB wedged (FILE_ERROR_NO_SPACE), which also blocked
// WebSockets until site data was cleared. public/sw.js only unregisters.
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
                    // Only peel Babel off. Splitting React and Ant Design into
                    // their own chunks made them import each other, so the
                    // Ant Design file ran before React.createContext existed.
                    if (id.includes("@babel/standalone")) return "babel";
                    return undefined;
                },
            },
        },
    },
    server: {
        host: true,
        port: 5173,
        strictPort: true,
    },
    plugins: [react(), svgr()],
});
