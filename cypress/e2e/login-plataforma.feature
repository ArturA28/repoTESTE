# language: pt

Funcionalidade: Login Plataforma
  Como usuário cadastrado na plataforma
  Quero realizar login com minhas credenciais
  Para acessar meu painel de controle

  Contexto:
    Dado que o usuário acessa a página de login da plataforma

  Cenário: Login com sucesso na plataforma
    Quando preenche o campo de e-mail com "maria.oliveira@workshopteste.com"
    E preenche o campo de senha da plataforma com "Workshop@2024"
    E clica no botão de entrar
    Então o sistema autentica o usuário com sucesso
    E redireciona para o Dashboard do usuário
    E o nome do usuário é exibido no cabeçalho da página

  Cenário: Tentativa de login com credenciais inválidas
    Quando preenche o campo de e-mail com "usuario.inexistente@workshopteste.com"
    E preenche o campo de senha da plataforma com "SenhaErrada@123"
    E clica no botão de entrar
    Então uma mensagem de erro de credenciais inválidas é exibida
    E o usuário permanece na página de login da plataforma

  Cenário: Tentativa de login com campos vazios
    Quando clica no botão de entrar sem preencher os campos
    Então os campos obrigatórios devem ser destacados com erro
