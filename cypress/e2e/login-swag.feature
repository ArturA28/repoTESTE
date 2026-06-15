# language: pt

Funcionalidade: Login Swag Labs
  Como usuário cadastrado no Swag Labs
  Quero realizar login com minhas credenciais
  Para acessar o catálogo de produtos

  Contexto:
    Dado que o usuário acessa o site do Swag Labs

  Cenário: Login com sucesso com credenciais válidas
    Quando preenche o campo de usuário com "standard_user"
    E preenche o campo de senha com "secret_sauce"
    E clica no botão de login
    Então deve ser redirecionado para a página de produtos
    E o título "PRODUCTS" deve estar visível na tela

  Cenário: Tentativa de login com senha incorreta
    Quando preenche o campo de usuário com "standard_user"
    E preenche o campo de senha com "senha_errada"
    E clica no botão de login
    Então uma mensagem de erro deve ser exibida
    E o usuário permanece na página de login

  Cenário: Tentativa de login com usuário bloqueado
    Quando preenche o campo de usuário com "locked_out_user"
    E preenche o campo de senha com "secret_sauce"
    E clica no botão de login
    Então uma mensagem de erro deve ser exibida
    E o usuário permanece na página de login
