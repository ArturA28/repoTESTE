// ============================================================
// cypress/support/e2e.js
// Arquivo de suporte global — carregado antes de cada spec
// ============================================================

// Importa o suporte do Cucumber Preprocessor
// Necessário para o mapeamento de steps funcionar corretamente
import '@badeball/cypress-cucumber-preprocessor/support';

// Importa os comandos customizados definidos em commands.js
import './commands';

// Suprime erros de JS não capturados da aplicação durante os testes
// (evita falhas por erros externos ao escopo do teste)
Cypress.on('uncaught:exception', (err) => {
  // Retorna false para não falhar o teste por erros da aplicação
  console.warn('Erro não capturado ignorado:', err.message);
  return false;
});
