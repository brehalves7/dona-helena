import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#C5A059", // Dourado
                    foreground: "#FFFFFF",
                },
                secondary: {
                    DEFAULT: "#F5F5F0", // Off-white
                    foreground: "#1A1A1A",
                }
            },
        },
    },
    plugins: [],
};
export default config;
