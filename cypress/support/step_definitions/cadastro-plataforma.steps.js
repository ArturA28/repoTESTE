// ============================================================
// cypress/support/step_definitions/cadastro-plataforma.steps.js
// Steps para a Feature: Cadastro Plataforma
// Responsável: Integrante 3
// ============================================================

const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');

// ─── SELETORES ────────────────────────────────────────────────────────────────
// Estratégia de seletores em cascata: tenta o mais específico primeiro.
// Se o seletor do campo "Nome Completo" não existir, o teste falha com
// mensagem clara indicando qual elemento não foi encontrado.
const SEL = {
  formularioCadastro: 'form#cadastro, form.register, form[action*="cadastro"], form[action*="register"]',
  botaoCadastrar:     'button[type="submit"], input[type="submit"]',
  mensagemSucesso:    '.sucesso, .alert-success, [class*="success"], [role="alert"]',
  mensagemErroDupl:   '.erro, .alert-danger, [class*="error"], [role="alert"]',
  mensagemErroSenha:  '.erro-senha, .senha-invalida, [class*="error"], [role="alert"]',
};

/**
 * Função auxiliar: retorna o seletor do campo baseado no rótulo/nome.
 * Suporta múltiplas estratégias de seleção para aumentar a robustez.
 *
 * @param {string} nomeCampo - Nome do campo como aparece no .feature
 * @returns {string} Seletor CSS para o campo
 */
function seletorCampo(nomeCampo) {
  // Mapeamento de nomes amigáveis para seletores CSS
  const mapa = {
    'Nome Completo': 'input[name="nome"], input[name="fullName"], input[placeholder*="Nome"], #nome',
    'E-mail':        'input[name="email"], input[type="email"], input[placeholder*="mail"], #email',
    'Senha':         'input[name="senha"], input[name="password"], input[type="password"]:first, #senha',
    'Confirmar Senha': 'input[name="confirmarSenha"], input[name="confirmPassword"], input[type="password"]:last, #confirmar-senha',
  };

  return mapa[nomeCampo] || `input[placeholder*="${nomeCampo}"], input[name*="${nomeCampo}"]`;
}

// ─── GIVEN — Contexto/Pré-condições ──────────────────────────────────────────

/**
 * Acessa a página de cadastro da plataforma.
 * ATENÇÃO: Atualize a URL abaixo com o endereço real da plataforma.
 */
Given('que o usuário acessa a página de cadastro da plataforma', () => {
  // TODO: Substitua pela URL real da plataforma
  cy.visit('/cadastro');

  // Aguarda estabilização da página
  cy.get('body').should('be.visible');
});

/**
 * Verifica se o formulário de cadastro está visível e interativo.
 */
Given('a tela de registro está visível', () => {
  cy.get(SEL.formularioCadastro)
    .should('be.visible');

  cy.get(SEL.botaoCadastrar)
    .should('be.visible')
    .and('not.be.disabled');
});

// ─── WHEN — Ações do usuário ─────────────────────────────────────────────────

/**
 * Preenche qualquer campo do formulário usando o mapeamento de seletores.
 * Este step genérico cobre: Nome Completo, E-mail, Senha, Confirmar Senha.
 *
 * O Cucumber interpreta:
 *   Quando preenche o campo "Nome Completo" com "Maria Oliveira"
 *   → campo = "Nome Completo", valor = "Maria Oliveira"
 */
When('preenche o campo {string} com {string}', (campo, valor) => {
  const seletor = seletorCampo(campo);

  cy.get(seletor)
    .should('be.visible')   // Garante que o campo está na tela
    .clear()                // Remove qualquer conteúdo anterior
    .type(valor)            // Digita o valor
    .blur();                // Tira o foco para disparar validações em tempo real
});

/**
 * Clica no botão de cadastrar para submeter o formulário.
 */
When('clica no botão de cadastrar', () => {
  cy.get(SEL.botaoCadastrar)
    .should('be.visible')
    .click();
});

// ─── THEN — Verificações/Resultados esperados ─────────────────────────────────

/**
 * Verifica que a mensagem de sucesso no cadastro é exibida.
 * Timeout maior para aguardar possível processamento do servidor.
 */
Then('o sistema exibe mensagem de sucesso no cadastro', () => {
  cy.get(SEL.mensagemSucesso, { timeout: 10000 })
    .should('be.visible');
});

/**
 * Verifica redirecionamento para a página de login após cadastro.
 */
Then('redireciona o usuário para a página de login', () => {
  // Aguarda a navegação — URL deve conter /login
  cy.url({ timeout: 8000 })
    .should('include', '/login');
});

/**
 * Verifica mensagem de erro quando e-mail já está cadastrado.
 */
Then('o sistema exibe mensagem de erro de e-mail duplicado', () => {
  cy.get(SEL.mensagemErroDupl, { timeout: 8000 })
    .should('be.visible')
    .and('not.be.empty');

  // Garante que o usuário permaneceu no cadastro
  cy.url().should('include', '/cadastro');
});

/**
 * Verifica mensagem de erro quando senhas não coincidem.
 */
Then('o sistema exibe mensagem de erro de senhas não coincidem', () => {
  cy.get(SEL.mensagemErroSenha, { timeout: 8000 })
    .should('be.visible')
    .and('not.be.empty');

  cy.url().should('include', '/cadastro');
});
