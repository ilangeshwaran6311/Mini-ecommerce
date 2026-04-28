/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Custom brand colors
                primary: '#FF6B6B',    // Red for primary actions
                secondary: '#4ECDC4',  // Teal for secondary elements
                dark: '#2C3E50',       // Dark blue-gray for text
                success: '#00D4AA',    // Green for success messages
                warning: '#FFB627',    // Yellow for warnings
                danger: '#FF6B6B',     // Red for errors
            },
            fontFamily: {
                // Custom font families
                sans: ['Inter', 'sans-serif'],
                mono: ['Fira Code', 'monospace'],
            },
            spacing: {
                // Custom spacing if needed
                '128': '32rem',
                '144': '36rem',
            },
            borderRadius: {
                // Custom border radius
                '4xl': '2rem',
            },
            boxShadow: {
                // Custom shadows
                'card': '0 4px 12px rgba(0, 0, 0, 0.08)',
                'card-hover': '0 12px 24px rgba(0, 0, 0, 0.12)',
            },
            transitionDuration: {
                // Custom transition speeds
                '0': '0ms',
                '2000': '2000ms',
            },
        },
    },
    plugins: [],
    darkMode: 'class', // Enable dark mode with class strategy
};
