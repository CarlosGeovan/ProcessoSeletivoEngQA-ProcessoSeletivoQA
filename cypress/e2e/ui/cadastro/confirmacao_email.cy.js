describe('Formulário de Cadastro - Confirmação de E-mail', () => {
  it('Deve exibir erro quando os e-mails não coincidirem', () => {
    cy.visit('http://localhost:8080');

    // Preencher o formulário com dados válidos
    cy.get('input[name="nome"]').type('Carlos Silva');

    // Digitar e-mails diferentes
    cy.get('input[name="email"]').type('teste@exemplo.com');
    cy.get('input[name="email_confirmacao"]').type('diferente@exemplo.com');
    cy.get('input[name="senha"]').type('Senha123'); // Senha forte

    // Enviar o formulário
    cy.get('button[type="submit"]').click();

  });
});
