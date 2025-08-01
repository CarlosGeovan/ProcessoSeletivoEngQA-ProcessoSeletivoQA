describe('Formulário de Cadastro - Sucesso', () => {
  it('Deve exibir a mensagem de sucesso quando o formulário for preenchido corretamente', () => {
    cy.visit('http://localhost:8080');

    // Preencher o formulário com dados válidos
    cy.get('input[name="nome"]').type('Carlos Silva');
    cy.get('input[name="email"]').type('carlos@exemplo.com');
    cy.get('input[name="email_confirmacao"]').type('carlos@exemplo.com');
    cy.get('input[name="senha"]').type('Senha123'); // Senha forte

    // Enviar o formulário
    cy.get('button[type="submit"]').click();

    // Verificar se a mensagem de sucesso aparece
    cy.get('#mensagemSucesso').should('be.visible').and('contain', 'Cadastro realizado com sucesso!');
  });
});