/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    dark: "#0a1628",
                    light: "#1a2f50",
                    DEFAULT: "#0d1e3a",
                },
                blue: {
                    primary: "#1a73e8",
                    deep: "#1557b0",
                    light: "#e8f0fe",
                    pale: "#f0f4ff",
                    bright: "#4285f4",
                    accent: "#0057d9",
                },
                teal: {
                    primary: "#1a73e8",
                    pale: "#e8f0fe",
                    glow: "#4285f4",
                },
                cream: {
                    DEFAULT: "#f8faff",
                    dark: "#e8eef8",
                    200: "#d1dcf5",
                    50: "#fafbff",
                },
                amber: {
                    light: "#fff8e1",
                    brand: "#f59e0b",
                },
                coral: {
                    DEFAULT: "#fb7185",
                    light: "#fff1f2",
                },
                green: {
                    exam: "#00a86b",
                },
                orange: {
                    primary: "#f97316",
                    bright: "#fb923c",
                    deep: "#ea580c",
                },
                brand: {
                    orange: "#ff6b00",
                    navy: "#0a1628",
                    white: "#ffffff",
                }
            },
            boxShadow: {
                'premium': '0 20px 50px -12px rgba(26, 115, 232, 0.12)',
                'glow': '0 0 25px rgba(26, 115, 232, 0.25)',
                'inner-light': 'inset 0 1px 0 rgba(255, 255, 255, 0.5)',
                'blue-glow': '0 8px 30px rgba(26, 115, 232, 0.3)',
            },
            backgroundImage: {
                'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 100%)',
                'mesh-gradient': 'radial-gradient(at 0% 0%, rgba(26, 115, 232, 0.06) 0, transparent 50%), radial-gradient(at 50% 0%, rgba(10, 22, 40, 0.03) 0, transparent 50%), radial-gradient(at 100% 0%, rgba(66, 133, 244, 0.04) 0, transparent 50%)',
                'blue-gradient': 'linear-gradient(135deg, #1a73e8 0%, #1557b0 100%)',
                'hero-gradient': 'linear-gradient(135deg, #0a1628 0%, #1a2f50 50%, #0d1e3a 100%)',
            },
            fontFamily: {
                display: ["var(--font-inter)", "sans-serif"],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-subtle': 'pulse-subtle 4s ease-in-out infinite',
                'ticker': 'ticker 60s linear infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'pulse-subtle': {
                    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
                    '50%': { opacity: '0.8', transform: 'scale(1.02)' },
                },
                ticker: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
            },
        },
    },
    plugins: [],
};
