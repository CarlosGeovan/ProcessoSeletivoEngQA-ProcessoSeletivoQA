Estrutura do README

Testes de API com Jest
Este projeto realiza testes de API utilizando o Jest, uma ferramenta popular para realizar testes automatizados em JavaScript. 
O objetivo deste projeto é garantir que as rotas da API de usuários estejam funcionando corretamente e respondam conforme esperado, 
mesmo sob condições de erro.

1. Estrutura do Projeto

TESTEDEAPI
├── coverage
├── node_modules
├── src
├── tests
├── jest.config.js
├── package-lock.json
└── package.json

2. Pré-Requisitos
Antes de rodar os testes, verifique se você possui o Node.js instalado em sua máquina. Você pode verificar isso com o comando:
node -v
Caso não tenha o Node.js, instale-o através do site oficial: Node.js.

3. Instalando as Dependências
Para instalar as dependências do projeto, execute o comando a seguir no diretório do projeto:
npm install

4. Rodando os Testes
Após as dependências estarem instaladas, para rodar os testes automatizados, execute:
npm test
Este comando irá rodar os testes utilizando o Jest.

5. Explicação dos Testes
Os testes realizados verificam as rotas da API de Usuários. A API realiza as operações de:
GET /users: Retorna todos os usuários registrados.
POST /users: Cria um novo usuário (verificando se o nome foi informado).
Simulação de erro no servidor: Gera um erro no servidor e verifica se a resposta é um status 500.

6. Resultados da Execução
Após a execução dos testes, o Jest mostra o seguinte resultado:
PASS  tests/api.test.js
  Testando a API de Usuários
    √ GET /users retorna status 200 e lista de usuários (21 ms)
    √ POST /users retorna erro 400 se faltar o nome (17 ms)
    √ Simular erro no servidor e retorna status 500 (31 ms)

----------|---------|----------|---------|---------|-------------------
File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------|---------|----------|---------|---------|-------------------
All files |   84.21 |       50 |     100 |   84.21 |                   
 app.js   |   84.21 |       50 |     100 |   84.21 | 25-28            
----------|---------|----------|---------|---------|-------------------
Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
Snapshots:   0 total
Time:        0.632 s, estimated 1 s
Ran all test suites.
Testes executados: 3
Testes com sucesso: 3
Cobertura de Código:
Statements: 84.21%
Branches: 50% (há 50% de branches não cobertos)
Funções: 100% coberto
Linhas: 84.21%

7. Análise dos Resultados
✅ Tempo de resposta
O tempo médio de resposta das rotas foi satisfatório:
GET /users: 21 ms
POST /users: 17 ms
Simulação de erro: 31 ms

✅ Erros de requisição
Todos os testes passaram sem erros de requisição.
POST /users gerou um erro esperado (status 400) quando o nome não foi enviado no corpo da requisição.

✅ Estabilidade do sistema
O sistema respondeu corretamente durante o teste sem travamentos ou falhas inesperadas.
A simulação de erro no servidor gerou o status 500 como esperado.
8. Conclusão
Os testes foram executados com sucesso e a API se comportou como esperado em todas as situações testadas. A cobertura de código está boa, embora a cobertura de branches poderia ser melhorada.