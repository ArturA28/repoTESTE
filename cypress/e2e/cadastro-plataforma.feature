# language: pt

Funcionalidade: Cadastro Plataforma
  Como novo usuário
  Quero realizar meu cadastro na plataforma
  Para ter acesso às funcionalidades disponíveis

  Cenário: Cadastro com dados válidos
    Dado que o usuário acessa a página de cadastro da plataforma
    E a tela de registro está visível
    Quando preenche o campo "Nome Completo" com "Maria Oliveira"
    E preenche o campo "E-mail" com "maria.oliveira@workshopteste.com"
    E preenche o campo "Senha" com "Workshop@2024"
    E preenche o campo "Confirmar Senha" com "Workshop@2024"
    E clica no botão de cadastrar
    Então o sistema exibe mensagem de sucesso no cadastro
    E redireciona o usuário para a página de login

  Cenário: Tentativa de cadastro com e-mail já existente
    Dado que o usuário acessa a página de cadastro da plataforma
    E a tela de registro está visível
    Quando preenche o campo "Nome Completo" com "Maria Oliveira"
    E preenche o campo "E-mail" com "email.ja.cadastrado@workshopteste.com"
    E preenche o campo "Senha" com "Workshop@2024"
    E preenche o campo "Confirmar Senha" com "Workshop@2024"
    E clica no botão de cadastrar
    Então o sistema exibe mensagem de erro de e-mail duplicado

  Cenário: Tentativa de cadastro com senhas diferentes
    Dado que o usuário acessa a página de cadastro da plataforma
    E a tela de registro está visível
    Quando preenche o campo "Nome Completo" com "Carlos Souza"
    E preenche o campo "E-mail" com "carlos.souza@workshopteste.com"
    E preenche o campo "Senha" com "Workshop@2024"
    E preenche o campo "Confirmar Senha" com "SenhaErrada@2024"
    E clica no botão de cadastrar
    Então o sistema exibe mensagem de erro de senhas não coincidem
