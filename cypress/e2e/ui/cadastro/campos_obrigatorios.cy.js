describe('Formulário de Cadastro - Campo obrigatório', () => {
  it('Não deve permitir enviar o formulário com campos obrigatórios vazios', () => {
    cy.visit('http://localhost:8080');

    cy.get('button[type="submit"]').click();
    cy.get('.error-message').should('contain', 'Este campo é obrigatório');
  });
});
