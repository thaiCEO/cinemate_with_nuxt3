import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
    theme: {
        extend: {
            fontFamily: {
                sans: ['Battambang', 'Inter', 'Roboto', 'sans-serif'],
                bayon: ['Bayon', 'cursive'],
                moul: ['Moul', 'serif'],
                battambang: ['Battambang', 'system-ui']
            }
        }
    }
}
