Estrutura do README

Testes de Carga com k6
Este projeto realiza testes de carga utilizando o k6, uma ferramenta poderosa para realizar testes de performance em APIs.

Estrutura de Diretórios

Projeto
└───testesDePerformance

Pré-requisitos
Antes de executar o teste, você precisa ter o k6 instalado em sua máquina.

Instruções para Execução
1. Levantar o servidor (caso necessário)
Certifique-se de que o servidor da API esteja em funcionamento. Caso esteja testando uma API mock, ela pode ser executada com o comando:
http-server .
Este comando iniciará um servidor local para simular o ambiente de execução.

2. Executar o teste de carga
Com o servidor funcionando, execute o seguinte comando para rodar o teste de carga com o k6:
k6 run loadTest.js
Este comando vai rodar o script loadTest.js e simular 100 usuários simultâneos acessando a API.

Resultados do Teste

execution: local
    script: loadTest.js
    ✓ status é 200

    checks.........................: 100.00% 2956 out of 2956
    data_received..................: 18 MB   592 kB/s
    data_sent......................: 302 kB  9.7 kB/s
    http_req_blocked...............: avg=3.48ms   min=0s      med=0s       max=148.06ms p(90)=0s      p(95)=0s
    http_req_connecting............: avg=686.89µs min=0s      med=0s       max=25.02ms  p(90)=0s      p(95)=0s
    http_req_duration..............: avg=29.79ms  min=12.06ms med=23.35ms  max=303.17ms p(90)=43.87ms p(95)=84.31ms
       { expected_response:true }...: avg=29.79ms  min=12.06ms med=23.35ms  max=303.17ms p(90)=43.87ms p(95)=84.31ms
    http_req_failed................: 0.00%   0 out of 2956
    http_req_receiving.............: avg=1.55ms   min=0s      med=710.35µs max=267.47ms p(90)=3.27ms  p(95)=5.12ms
    http_req_sending...............: avg=47.26µs  min=0s      med=0s       max=2.09ms   p(90)=0s      p(95)=507.72µs
    http_req_tls_handshaking.......: avg=2.31ms   min=0s      med=0s       max=109.2ms  p(90)=0s      p(95)=0s
    http_req_waiting...............: avg=28.19ms  min=9.9ms   med=22.09ms  max=270.52ms p(90)=41.66ms p(95)=79.46ms
    http_reqs......................: 2956    95.288991/s
    iteration_duration.............: avg=1.03s    min=1.01s   med=1.02s    max=1.3s     p(90)=1.04s   p(95)=1.08s
    iterations.....................: 2956    95.288991/s
    vus............................: 16      min=16           max=100
    vus_max........................: 100     min=100          max=100

Análise dos Resultados
O teste de carga realizado simula 100 usuários simultâneos acessando a API, e analisa os seguintes pontos:

✅ Tempo de Resposta
A média de tempo de resposta foi de 29.79ms, com um máximo de 303.17ms. Isso indica que a API consegue responder rapidamente, mesmo sob carga alta de usuários.

✅ Erros de Requisição
O teste não detectou erros de requisição (0.00%). Isso é um ótimo indicativo de que a API está lidando bem com múltiplos usuários simultâneos.

✅ Uso de CPU/Memória
Embora o k6 não forneça dados diretos de uso de CPU e memória, você pode monitorar esses parâmetros através de outras ferramentas de monitoramento, como o Grafana,
enquanto os testes de carga estão sendo executados. Isso ajudaria a verificar se a API e o servidor estão mantendo sua estabilidade sob carga.

Conclusão
A API se comportou bem sob carga com 100 usuários simultâneos. Não houve falhas e os tempos de resposta estavam dentro de limites aceitáveis.