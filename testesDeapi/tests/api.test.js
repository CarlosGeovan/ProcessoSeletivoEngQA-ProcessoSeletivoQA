const request = require('supertest');
const app = require('../src/app');  // Importa o servidor Express

describe('Testando a API de Usuários', () => {

    // Cenário 1: GET /users retorna status 200 e lista de usuários
    test('GET /users retorna status 200 e lista de usuários', async () => {
        const response = await request(app).get('/users');
        expect(response.status).toBe(200);  // O status deve ser 200
        expect(Array.isArray(response.body)).toBe(true);  // A resposta deve ser um array
        expect(response.body[0]).toHaveProperty('id');  // O primeiro usuário deve ter um campo 'id'
        expect(response.body[0]).toHaveProperty('name');  // O primeiro usuário deve ter um campo 'name'
    });

    // Cenário 2: POST /users retorna erro 400 se faltar o nome
    test('POST /users retorna erro 400 se faltar o nome', async () => {
        const response = await request(app)
            .post('/users')
            .send({ email: 'test@example.com' });  // Envia sem o campo 'name'

        expect(response.status).toBe(400);  // O status deve ser 400, pois o campo nome é obrigatório
        expect(response.body).toHaveProperty('error');  // A resposta deve conter a propriedade 'error'
        expect(response.body.error).toBe('Campo nome é obrigatório');  // A mensagem de erro deve ser a esperada
    });

    // Cenário 3: Simular erro no servidor
    test('Simular erro no servidor e retorna status 500', async () => {
        const response = await request(app).get('/server-error');  // Rota que simula um erro no servidor
        expect(response.status).toBe(500);  // O status esperado é 500, indicando erro no servidor
        expect(response.body).toHaveProperty('error');  // A resposta deve conter a propriedade 'error'
        expect(response.body.error).toBe('Erro interno no servidor');  // A mensagem de erro deve ser a esperada
    });

});