// ============================================================
// cypress/support/step_definitions/login-swag.steps.js
// Steps para a Feature: Login Swag Labs
// Responsável: Integrante 1
// Site: https://www.saucedemo.com
// ============================================================

const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');

// ─── SELETORES ────────────────────────────────────────────────────────────────
// Centralizar seletores aqui facilita manutenção: se o HTML mudar,
// basta atualizar neste único lugar.
const SEL = {
  campoUsuario:  '#user-name',
  campoSenha:    '#password',
  botaoLogin:    '#login-button',
  tituloPagina:  '.title',
  mensagemErro:  '[data-test="error"]',
};

// ─── GIVEN — Contexto/Pré-condições ──────────────────────────────────────────

/**
 * Navega para a página inicial do Swag Labs.
 * Este step é usado no "Contexto:" do .feature, então roda antes
 * de TODOS os cenários desta feature automaticamente.
 */
Given('que o usuário acessa o site do Swag Labs', () => {
  cy.visit('https://www.saucedemo.com');

  // Garante que a página carregou e o formulário está visível
  cy.get(SEL.campoUsuario).should('be.visible');
  cy.get(SEL.campoSenha).should('be.visible');
  cy.get(SEL.botaoLogin).should('be.visible');
});

// ─── WHEN — Ações do usuário ─────────────────────────────────────────────────

/**
 * Digita o nome de usuário no campo Username.
 * O parâmetro {string} captura o valor entre aspas do .feature:
 *   Quando preenche o campo de usuário com "standard_user"
 *                                           ↑ este valor vira `usuario`
 */
When('preenche o campo de usuário com {string}', (usuario) => {
  cy.get(SEL.campoUsuario)
    .clear()           // Limpa qualquer valor preexistente
    .type(usuario);    // Digita o valor recebido do .feature
});

/**
 * Digita a senha no campo Password.
 */
When('preenche o campo de senha com {string}', (senha) => {
  cy.get(SEL.campoSenha)
    .clear()
    .type(senha);
});

/**
 * Clica no botão de login para submeter o formulário.
 */
When('clica no botão de login', () => {
  cy.get(SEL.botaoLogin).click();
});

// ─── THEN — Verificações/Resultados esperados ─────────────────────────────────

/**
 * Verifica se houve redirecionamento para a página de produtos.
 * A URL deve conter "/inventory.html" após login bem-sucedido.
 */
Then('deve ser redirecionado para a página de produtos', () => {
  cy.url().should('include', '/inventory.html');
});

/**
 * Verifica se o título "PRODUCTS" está visível — confirma login OK.
 * O parâmetro {string} recebe o texto esperado do .feature.
 */
Then('o título {string} deve estar visível na tela', (titulo) => {
  cy.get(SEL.tituloPagina)
    .should('be.visible')
    .and('have.text', titulo);
});

/**
 * Verifica se a mensagem de erro é exibida para login inválido.
 * O seletor [data-test="error"] é o padrão do Swag Labs.
 */
Then('uma mensagem de erro deve ser exibida', () => {
  cy.get(SEL.mensagemErro)
    .should('be.visible')
    .and('not.be.empty');
});

/**
 * Confirma que o usuário permaneceu na página de login (não foi redirecionado).
 */
Then('o usuário permanece na página de login', () => {
  cy.url().should('include', 'saucedemo.com');
  cy.url().should('not.include', '/inventory');
  cy.get(SEL.botaoLogin).should('be.visible');
});
