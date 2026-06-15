// ============================================================
// cypress/support/step_definitions/login-plataforma.steps.js
// Steps para a Feature: Login Plataforma
// Responsável: Integrante 4
// ============================================================

const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');

// ─── SELETORES ────────────────────────────────────────────────────────────────
const SEL = {
  campoEmail:          'input[type="email"], input[name="email"], #email',
  campoSenha:          'input[type="password"], input[name="senha"], input[name="password"], #senha',
  botaoEntrar:         'button[type="submit"], input[type="submit"]',
  mensagemErro:        '.erro, .alert-danger, [class*="error"], [role="alert"]',
  dashboard:           '.dashboard, #dashboard, [class*="dashboard"]',
  nomeUsuarioHeader:   'header .usuario, header .nome, .navbar .user-name, nav .perfil',
  camposObrigatorios:  'input:invalid, .campo-erro, [aria-invalid="true"]',
};

// ─── GIVEN — Contexto/Pré-condições ──────────────────────────────────────────

/**
 * Acessa a página de login da plataforma.
 * Este step é usado no "Contexto:" do .feature, executando antes
 * de todos os cenários desta feature.
 *
 * ATENÇÃO: Substitua a URL abaixo pelo endereço real da plataforma.
 */
Given('que o usuário acessa a página de login da plataforma', () => {
  // TODO: Substitua pela URL real da plataforma
  cy.visit('/login');

  // Aguarda os campos de login estarem visíveis
  cy.get(SEL.campoEmail).should('be.visible');
  cy.get(SEL.campoSenha).should('be.visible');
  cy.get(SEL.botaoEntrar).should('be.visible');
});

// ─── WHEN — Ações do usuário ─────────────────────────────────────────────────

/**
 * Preenche o campo de e-mail com o valor recebido do .feature.
 * Seletor diferenciado do cadastro para evitar conflito de steps
 * caso ambos os arquivos de steps sejam carregados simultaneamente.
 */
When('preenche o campo de e-mail com {string}', (email) => {
  cy.get(SEL.campoEmail)
    .should('be.visible')
    .clear()
    .type(email);
});

/**
 * Preenche o campo de senha da plataforma.
 * O nome do step inclui "da plataforma" para não conflitar com o
 * step de senha do Swag Labs (login-swag.steps.js).
 */
When('preenche o campo de senha da plataforma com {string}', (senha) => {
  cy.get(SEL.campoSenha)
    .should('be.visible')
    .clear()
    .type(senha);
});

/**
 * Clica no botão de entrar para submeter o formulário de login.
 */
When('clica no botão de entrar', () => {
  cy.get(SEL.botaoEntrar)
    .should('be.visible')
    .click();
});

/**
 * Clica no botão de entrar sem preencher os campos.
 * Usado no cenário de validação de campos obrigatórios.
 */
When('clica no botão de entrar sem preencher os campos', () => {
  // Garante que os campos estão vazios antes de submeter
  cy.get(SEL.campoEmail).clear();
  cy.get(SEL.campoSenha).clear();

  cy.get(SEL.botaoEntrar).click();
});

// ─── THEN — Verificações/Resultados esperados ─────────────────────────────────

/**
 * Verifica que o login foi realizado com sucesso.
 * Confirma que a URL mudou (saiu do /login).
 */
Then('o sistema autentica o usuário com sucesso', () => {
  // URL não deve mais ser a de login
  cy.url({ timeout: 10000 })
    .should('not.include', '/login');
});

/**
 * Verifica o redirecionamento para o Dashboard após login.
 */
Then('redireciona para o Dashboard do usuário', () => {
  cy.url({ timeout: 8000 })
    .should('include', '/dashboard');

  // Confirma que elementos do dashboard estão visíveis
  cy.get(SEL.dashboard, { timeout: 8000 })
    .should('be.visible');
});

/**
 * Verifica que o nome do usuário aparece no cabeçalho.
 * Isso confirma que a sessão foi criada corretamente.
 */
Then('o nome do usuário é exibido no cabeçalho da página', () => {
  cy.get(SEL.nomeUsuarioHeader)
    .should('be.visible')
    .and('not.be.empty');
});

/**
 * Verifica mensagem de erro para credenciais inválidas.
 */
Then('uma mensagem de erro de credenciais inválidas é exibida', () => {
  cy.get(SEL.mensagemErro, { timeout: 8000 })
    .should('be.visible')
    .and('not.be.empty');
});

/**
 * Confirma que o usuário permaneceu na página de login após erro.
 */
Then('o usuário permanece na página de login da plataforma', () => {
  cy.url().should('include', '/login');
  cy.get(SEL.botaoEntrar).should('be.visible');
});

/**
 * Verifica que campos com erro são destacados visualmente.
 * Checa validação nativa HTML5 (input:invalid) ou classes de erro.
 */
Then('os campos obrigatórios devem ser destacados com erro', () => {
  // Estratégia 1: validação nativa do HTML5
  cy.get(SEL.camposObrigatorios)
    .should('exist');

  // Permanece na página de login
  cy.url().should('include', '/login');
});
