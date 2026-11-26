const escala = nombre => Object.fromEntries(
  [50,100,200,300,400,500,600,700,800,900,950].map(n => [n, `rgb(var(--${nombre}-${n}) / <alpha-value>)`])
);

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ...Object.fromEntries(['blue','teal','cyan','indigo','violet','purple','pink','rose','sky'].map(n => [n, escala('principal')])),
        ...Object.fromEntries(['gris','gray','slate','zinc','neutral','stone'].map(n => [n, escala('neutral')])),
        white: 'rgb(var(--superficie) / <alpha-value>)',
        acento: {
          DEFAULT: 'rgb(var(--principal-600) / <alpha-value>)',
          hover:   'rgb(var(--principal-700) / <alpha-value>)',
          claro:   'rgb(var(--principal-50)  / <alpha-value>)',
        },
        error: { DEFAULT: 'rgb(var(--error) / <alpha-value>)' },
        exito: { DEFAULT: 'rgb(var(--exito) / <alpha-value>)' },
      },
      fontSize: {
        xs:   ['12.5px', { lineHeight: '18px' }],
        sm:   ['14px',   { lineHeight: '20px' }],
        base: ['15px',   { lineHeight: '23px' }],
        lg:   ['17px',   { lineHeight: '26px' }],
        xl:   ['19px',   { lineHeight: '27px' }],
        '2xl':['24px',   { lineHeight: '31px', letterSpacing: '-0.02em' }],
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        campo:   '0.625rem',
        tarjeta: '0.875rem',
      },
      boxShadow: {
        sutil: '0 1px 2px rgb(var(--tinta) / 0.04), 0 4px 16px rgb(var(--tinta) / 0.05)',
      },
    },
  },
  plugins: [],
};
