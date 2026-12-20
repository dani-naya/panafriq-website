import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [tailwindcss()],
    build: {
        rollupOptions: {
            input: {
                main: "index.html",
                service: "service.html",
                about: "about.html",
                booking: "booking.html",
            },
        },
    },
});