# 🤖 Workshop de Automação — Cypress + Cucumber BDD

Projeto de automação de testes desenvolvido durante o Workshop de QA.  
Utiliza **Cypress 13** com **Cucumber Preprocessor (BDD)** para executar testes escritos em Gherkin (português).

---

## 📁 Estrutura do Projeto

```
cypress-workshop/
├── cypress/
│   ├── e2e/
│   │   ├── login-swag.feature          → Feature 1 (Integrante 1)
│   │   ├── site-deltapoint.feature     → Feature 2 (Integrante 2)
│   │   ├── cadastro-plataforma.feature → Feature 3 (Integrante 3)
│   │   └── login-plataforma.feature    → Feature 4 (Integrante 4)
│   ├── support/
│   │   ├── step_definitions/
│   │   │   ├── login-swag.steps.js
│   │   │   ├── site-deltapoint.steps.js
│   │   │   ├── cadastro-plataforma.steps.js
│   │   │   └── login-plataforma.steps.js
│   │   ├── e2e.js
│   │   └── commands.js
│   └── fixtures/
│       └── usuarios.json
├── cypress.config.js
├── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Instalação

### Pré-requisitos
- Node.js 18+
- npm
- Git

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/sua-equipe/cypress-workshop.git
cd cypress-workshop

# 2. Instale as dependências
npm install

# 3. Verifique a instalação
npx cypress --version
```

---

## ▶️ Executando os Testes

```bash
# Abre a interface visual (recomendado para desenvolvimento)
npm run cy:open

# Executa todos os testes em modo headless
npm run cy:run

# Executa apenas uma feature específica
npm run cy:run:swag        # Feature 1 - Login Swag Labs
npm run cy:run:deltapoint  # Feature 2 - Site Deltapoint
npm run cy:run:cadastro    # Feature 3 - Cadastro Plataforma
npm run cy:run:login       # Feature 4 - Login Plataforma
```

---

## 🧪 Features Implementadas

| Feature | Responsável | Cenários | Site/URL |
|---------|-------------|----------|----------|
| Login Swag Labs | Integrante 1 | 3 cenários | saucedemo.com |
| Site Deltapoint | Integrante 2 | 3 cenários | deltapoint.com.br |
| Cadastro Plataforma | Integrante 3 | 3 cenários | /cadastro |
| Login Plataforma | Integrante 4 | 3 cenários | /login |

---

## 👥 Equipe

| Integrante | GitHub | Feature |
|------------|--------|---------|
| Nome 1 | @usuario1 | Login Swag Labs |
| Nome 2 | @usuario2 | Site Deltapoint |
| Nome 3 | @usuario3 | Cadastro Plataforma |
| Nome 4 | @usuario4 | Login Plataforma |

---

## ⚠️ Configurações Necessárias

Antes de executar as features da plataforma (Cadastro e Login), atualize:

1. `cypress.config.js` → propriedade `baseUrl` com a URL da plataforma
2. `cypress/support/step_definitions/cadastro-plataforma.steps.js` → URL do `cy.visit()`
3. `cypress/support/step_definitions/login-plataforma.steps.js` → URL do `cy.visit()`
4. Seletores CSS nos arquivos `.steps.js` conforme o HTML real da plataforma

---

## 📚 Referências

- [Documentação Cypress](https://docs.cypress.io)
- [Cypress Cucumber Preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)
- [Referência Gherkin (BDD)](https://cucumber.io/docs/gherkin/reference/)
- [Swag Labs (prática)](https://www.saucedemo.com)
