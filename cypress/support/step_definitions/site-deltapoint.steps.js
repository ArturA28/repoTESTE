// ============================================================
// cypress/support/step_definitions/site-deltapoint.steps.js
// Steps para a Feature: Site Deltapoint
// Responsável: Integrante 2
// Site: https://www.deltapoint.com.br
// ============================================================

const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');

// ─── SELETORES ────────────────────────────────────────────────────────────────
// Nota: Ajuste os seletores abaixo conforme a estrutura real do site.
// Use o DevTools (F12 > Inspector) para identificar os atributos corretos.
const SEL = {
  body:             'body',
  tituloPrincipal:  'h1, .hero-title, .banner-title',
  secaoContato:     '#contato, .contato, section[id*="contato"]',
  campoNome:        'input[name="nome"], input[placeholder*="Nome"], #nome',
  campoEmail:       'input[name="email"], input[type="email"], #email',
  campoMensagem:    'textarea[name="mensagem"], textarea, #mensagem',
  botaoEnviar:      'button[type="submit"], input[type="submit"], .btn-enviar',
  confirmacao:      '.sucesso, .mensagem-enviada, .alert-success, [class*="success"]',
};

// ─── GIVEN — Contexto/Pré-condições ──────────────────────────────────────────

/**
 * Acessa o site da Deltapoint.
 * cy.visit() aguarda o carregamento da página antes de continuar.
 */
Given('que o usuário acessa o site da Deltapoint', () => {
  cy.visit('https://www.deltapoint.com.br');
  cy.get(SEL.body).should('be.visible');
});

/**
 * Rola a página até a seção de contato como pré-condição
 * (usado no cenário de envio de formulário com Contexto encadeado).
 */
Given('rola a página até a seção de contato', () => {
  cy.get(SEL.secaoContato)
    .scrollIntoView({ duration: 800 }); // Animação suave de scroll
});

// ─── WHEN — Ações do usuário ─────────────────────────────────────────────────

/**
 * Rola a página até a seção de contato.
 * scrollIntoView() garante que o elemento fica visível na viewport.
 */
When('rola a página até a seção de contato', () => {
  cy.get(SEL.secaoContato)
    .scrollIntoView({ duration: 800 });
});

/**
 * Preenche o campo de nome no formulário de contato.
 */
When('preenche o campo de nome com {string}', (nome) => {
  cy.get(SEL.campoNome)
    .should('be.visible')
    .clear()
    .type(nome);
});

/**
 * Preenche o campo de e-mail.
 * Seletor diferenciado para não conflitar com outros steps de e-mail.
 */
When('preenche o campo de email de contato com {string}', (email) => {
  cy.get(SEL.campoEmail)
    .should('be.visible')
    .clear()
    .type(email);
});

/**
 * Preenche o campo de mensagem (textarea).
 */
When('preenche o campo de mensagem com {string}', (mensagem) => {
  cy.get(SEL.campoMensagem)
    .should('be.visible')
    .clear()
    .type(mensagem);
});

/**
 * Submete o formulário clicando no botão de enviar.
 */
When('clica no botão de enviar mensagem', () => {
  cy.get(SEL.botaoEnviar)
    .should('be.visible')
    .click();
});

// ─── THEN — Verificações/Resultados esperados ─────────────────────────────────

/**
 * Verifica que a página inicial carregou sem erros.
 * Checa que o body está visível e não há erro 404/500.
 */
Then('a página principal deve ser carregada com sucesso', () => {
  cy.get(SEL.body).should('be.visible');

  // Verifica que não há página de erro
  cy.title().should('not.be.empty');
});

/**
 * Verifica se o título principal da página está visível.
 */
Then('o título da página deve estar visível', () => {
  cy.get(SEL.tituloPrincipal)
    .should('be.visible');
});

/**
 * Confirma que a seção de contato está na viewport após o scroll.
 */
Then('a seção de contato deve estar visível na tela', () => {
  cy.get(SEL.secaoContato)
    .should('be.visible');
});

/**
 * Verifica a exibição da mensagem de confirmação após envio do formulário.
 * O timeout maior (10s) acomoda possível delay de resposta do servidor.
 */
Then('uma confirmação de envio deve ser exibida', () => {
  cy.get(SEL.confirmacao, { timeout: 10000 })
    .should('be.visible');
});
