// Babel solo lo usa Jest (Vite compila el código con su propio plugin de React).
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
  // Jest no entiende `import.meta.env` (propio de Vite): este plugin lo reemplaza por process.env.
  plugins: ['babel-plugin-transform-vite-meta-env'],
};
