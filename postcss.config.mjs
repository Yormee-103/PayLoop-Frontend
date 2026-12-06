/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // Tailwind CSS v4 ships its PostCSS plugin separately and handles vendor
    // prefixing itself, so autoprefixer is no longer needed.
    "@tailwindcss/postcss": {},
  },
};

export default config;
