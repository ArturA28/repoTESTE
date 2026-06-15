// ============================================================
// cypress/support/commands.js
// Comandos customizados reutilizáveis entre todas as features
// ============================================================

/**
 * cy.loginSwag(usuario, senha)
 * Atalho para realizar login no Swag Labs sem passar pela UI.
 * Útil como pré-condição em testes que precisam do usuário logado.
 *
 * Uso:
 *   cy.loginSwag('standard_user', 'secret_sauce')
 */
Cypress.Commands.add('loginSwag', (usuario, senha) => {
  cy.visit('https://www.saucedemo.com');
  cy.get('#user-name').type(usuario);
  cy.get('#password').type(senha);
  cy.get('#login-button').click();
  cy.get('.title').should('be.visible');
});

/**
 * cy.preencherCampo(seletor, valor)
 * Limpa e digita em um campo. Aceita seletor CSS diretamente.
 *
 * Uso:
 *   cy.preencherCampo('#email', 'usuario@email.com')
 */
Cypress.Commands.add('preencherCampo', (seletor, valor) => {
  cy.get(seletor).should('be.visible').clear().type(valor);
});

/**
 * cy.verificarUrl(fragmento)
 * Verifica se a URL atual contém determinado trecho.
 *
 * Uso:
 *   cy.verificarUrl('/dashboard')
 */
Cypress.Commands.add('verificarUrl', (fragmento) => {
  cy.url().should('include', fragmento);
});

/**
 * cy.esperarPagina()
 * Aguarda o carregamento completo da página verificando o body.
 */
Cypress.Commands.add('esperarPagina', () => {
  cy.get('body').should('be.visible');
});
