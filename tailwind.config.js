/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
        colors: {
            magenta: '#ff00cc',
            primary: '#ff0077',
        },
        },
    },
    plugins: [],
}