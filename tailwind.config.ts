import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['var(--bd-ff-body)', 'sans-serif'],
        sora: ['Sora', 'sans-serif'],
      },
      colors: {
        theme: {
          primary: 'var(--clr-theme-primary)',  // #076cec
          secondary: 'var(--clr-theme-secondary)', // #1c58ef
        },
        common: {
          white: 'var(--clr-common-white)',
          black: 'var(--clr-common-black)',
          placeholder: 'var(--clr-common-placeholder)',
          heading: 'var(--clr-common-heading)',
          body: 'var(--clr-common-body-text)',
          selection: 'var(--clr-common-selection)',
        },
        text: {
          primary: 'var(--clr-text-primary)',
          secondary: 'var(--clr-text-secondary)',
          body: 'var(--clr-text-body)',
          2: 'var(--clr-text-2)',
          3: 'var(--clr-text-3)',
          4: 'var(--clr-text-4)',
        },
        bg: {
          1: 'var(--clr-bg-1)', // #F0F0F0
          2: 'var(--clr-bg-2)', // #191919
          3: 'var(--clr-bg-3)', // #EDF9FD
          4: 'var(--clr-bg-4)', // #F2FBFE
          5: 'var(--clr-bg-5)', // #f7f7f7
        },
        border: {
          1: 'var(--clr-border-1)',
          2: 'var(--clr-border-2)',
        }
      },
      fontSize: {
        'h1': ['var(--bd-fs-h1)', '1.3'],
        'h2': ['var(--bd-fs-h2)', '1.3'],
        'h3': ['var(--bd-fs-h3)', '1.3'],
        'h4': ['var(--bd-fs-h4)', '1.3'],
        'h5': ['var(--bd-fs-h5)', '1.3'],
        'h6': ['var(--bd-fs-h6)', '1.3'],
        'body': ['var(--bd-fs-body)', '26px'],
        'p': ['var(--bd-fs-p)', '26px'],
      },
      fontWeight: {
        thin: '100',
        elight: '200',
        light: '300',
        regular: '400',
        medium: '500',
        sbold: '600',
        bold: '700',
        ebold: '800',
        black: '900',
      }
    },
  },
  plugins: [],
};
export default config;
