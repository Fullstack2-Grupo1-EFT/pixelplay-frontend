// Configuración de Jest: pruebas unitarias del frontend (componentes, lógica y renderizado).
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
  moduleNameMapper: {
    // CSS y archivos estáticos no se procesan en las pruebas
    '\\.(css|scss)$': 'identity-obj-proxy',
    '\\.(png|jpe?g|gif|svg|webp|mp4)$': '<rootDir>/src/tests/__mocks__/archivoMock.js',
    // Axios publica ESM y Jest necesita su versión CommonJS
    '^axios$': 'axios/dist/node/axios.cjs',
  },
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/main.jsx', '!src/tests/**'],
};
