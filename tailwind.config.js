/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#FF4757', // RedBus-ish red but more modern
                    dark: '#E04050',
                    light: '#FF6B7D',
                },
                secondary: {
                    DEFAULT: '#2ED573',
                    dark: '#26AF61',
                },
                dark: {
                    DEFAULT: '#2F3542',
                    lighter: '#57606F',
                },
                light: {
                    DEFAULT: '#F1F2F6',
                    warmer: '#DFE4EA',
                }
            },
        },
    },
    plugins: [],
}
