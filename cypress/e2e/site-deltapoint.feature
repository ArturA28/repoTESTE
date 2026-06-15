# language: pt

Funcionalidade: Site Deltapoint
  Como visitante interessado nos serviços
  Quero navegar pelo site da Deltapoint
  Para conhecer a empresa e enviar uma mensagem de contato

  Cenário: Verificar carregamento da página inicial
    Dado que o usuário acessa o site da Deltapoint
    Então a página principal deve ser carregada com sucesso
    E o título da página deve estar visível

  Cenário: Navegar até a seção de contato
    Dado que o usuário acessa o site da Deltapoint
    Quando rola a página até a seção de contato
    Então a seção de contato deve estar visível na tela

  Cenário: Preencher e enviar o formulário de contato
    Dado que o usuário acessa o site da Deltapoint
    E rola a página até a seção de contato
    Quando preenche o campo de nome com "João Silva"
    E preenche o campo de email de contato com "joao.silva@workshopteste.com"
    E preenche o campo de mensagem com "Gostaria de mais informações sobre os serviços."
    E clica no botão de enviar mensagem
    Então uma confirmação de envio deve ser exibida
