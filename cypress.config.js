const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const {
  addCucumberPreprocessorPlugin,
} = require('@badeball/cypress-cucumber-preprocessor');

module.exports = defineConfig({
  e2e: {
    // Aponta para os arquivos .feature como specs
    specPattern: 'cypress/e2e/**/*.feature',

    // URL base — ajuste conforme a plataforma da equipe
    baseUrl: 'https://www.saucedemo.com',

    // Timeout padrão para comandos (ms)
    defaultCommandTimeout: 8000,

    // Timeout para navegação de página
    pageLoadTimeout: 30000,

    // Captura de screenshot em falha (automático)
    screenshotOnRunFailure: true,

    // Gravação de vídeo durante cy:run
    video: false,

    async setupNodeEvents(on, config) {
      // Ativa o plugin do Cucumber Preprocessor
      await addCucumberPreprocessorPlugin(on, config);

      // Configura o bundler esbuild para transpilar os .feature
      on(
        'file:preprocessor',
        createBundler({
          plugins: [],
        })
      );

      return config;
    },
  },
});
