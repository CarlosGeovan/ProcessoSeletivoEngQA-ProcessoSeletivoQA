Estrutura do README

Este projeto contém testes automatizados utilizando o Cypress para validar funcionalidades de um formulário de cadastro.
Abaixo, seguem as instruções para rodar o servidor localmente e executar os testes.

Estrutura de Diretórios

Projeto
├── cypress
├── e2e
│   └── ui
│       └── cadastro
├── fixtures
├── screenshots
└── support

Pré-requisitos
Antes de rodar os testes, é necessário levantar o servidor local para simular o ambiente de execução.

1. Levantar o servidor local
Para levantar o servidor, execute o seguinte comando dentro do diretório Projeto:
http-server .
Isso iniciará um servidor local que simula o ambiente de execução do formulário de cadastro.

2. Executar os testes com Cypress
Com o servidor local rodando, execute os testes com Cypress. No diretório Projeto, execute:
npx cypress run

Resultados dos Testes

Após a execução dos testes, o Cypress exibirá o seguinte resultado:
====================================================================================================

  (Run Starting)

  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ Cypress:        14.0.2                                                                         │
  │ Browser:        Electron 130 (headless)                                                        │
  │ Node Version:   v20.18.3                                                                       │
  │ Specs:          4 found (campos_obrigatorios.cy.js, confirmacao_email.cy.js, senha_forte.cy.js,│
  │                 sucesso.cy.js)                                                                 │
  │ Searched:       cypress/e2e/**/*.cy.{js,jsx,ts,tsx}                                            │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘

────────────────────────────────────────────────────────────────────────────────────────────────────

  Running:  campos_obrigatorios.cy.js                                                       (1 of 4)
  Formulário de Cadastro - Campo obrigatório
    √ Não deve permitir enviar o formulário com campos obrigatórios vazios (949ms)
  1 passing (2s)

────────────────────────────────────────────────────────────────────────────────────────────────────

  Running:  confirmacao_email.cy.js                                                         (2 of 4)
  Formulário de Cadastro - Confirmação de E-mail
    √ Deve exibir erro quando os e-mails não coincidirem (1493ms)
  1 passing (3s)

────────────────────────────────────────────────────────────────────────────────────────────────────

  Running:  senha_forte.cy.js                                                               (3 of 4)
  Formulário de Cadastro - Senha Forte
    √ A senha deve ter mínimo 8 caracteres, 1 letra maiúscula e 1 número (3943ms)
  1 passing (5s)

────────────────────────────────────────────────────────────────────────────────────────────────────

  Running:  sucesso.cy.js                                                                   (4 of 4)
  Formulário de Cadastro - Sucesso
    √ Deve exibir a mensagem de sucesso quando o formulário for preenchido corretamente (1546ms)
  1 passing (3s)

====================================================================================================

  (Run Finished)

  Spec                                              Tests  Passing  Failing  Pending  Skipped   
  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ √  campos_obrigatorios.cy.js                00:02        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  confirmacao_email.cy.js                  00:02        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  senha_forte.cy.js                        00:04        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  sucesso.cy.js                            00:02        1        1        -        -        - │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘

  √ All specs passed!                        00:12        4        4        -        -        -
Todos os testes passaram com sucesso!