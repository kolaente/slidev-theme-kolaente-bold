import { defineConfig } from 'unocss'

export default defineConfig({
    theme: {
        colors: {
            lightGray: '#f6f6f6',
            herbs: {
                green: '#135238',
                pink: '#e99ba3',
                blue: '#35395c',
                lightYellow: '#e8e2c5',
                yellow: '#eaaf4f',
            },
            seafood: {
                red: '#c11c14',
                pink: '#e77b75',
                yellow: '#e8b517',
            },
        },
        fontFamily: {
            hand: ['"Delicious Handrawn"', 'cursive'],
        },
    },
})