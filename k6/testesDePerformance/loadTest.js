import http from 'k6/http';
import { check, sleep } from 'k6';

// Defina o número de usuários simultâneos e duração do teste
export let options = {
    vus: 100, // 100 usuários virtuais simultâneos
    duration: '30s', // 30 segundos de teste
};

export default function () {
    // Enviar uma requisição GET para a API mock
    let res = http.get('https://jsonplaceholder.typicode.com/users');

    // Verificar se a resposta está ok (status 200)
    check(res, {
        'status é 200': (r) => r.status === 200,
    });

    // Pausar entre as requisições para simular comportamento real
    sleep(1);
}