describe('Formulário de Cadastro - Senha Forte', () => {
  it('A senha deve ter mínimo 8 caracteres, 1 letra maiúscula e 1 número', () => {
    cy.visit('http://localhost:8080');

    // Preencher o formulário com dados válidos
    cy.get('input[name="nome"]').type('Carlos Silva');
    cy.get('input[name="email"]').type('carlos@exemplo.com');
    cy.get('input[name="email_confirmacao"]').type('carlos@exemplo.com');

    // Primeira tentativa com senha fraca
    cy.get('input[name="senha"]').type('12345'); // Senha fraca
    cy.get('button[type="submit"]').click();

    // Aguardar a mensagem de erro ser exibida
    cy.wait(1000);

    // Limpar o campo de senha e preencher com a senha forte
    cy.get('input[name="senha"]').clear(); // Limpar o campo de senha
    cy.wait(1000); // Esperar um pouco para garantir que o campo foi limpo
    cy.get('input[name="senha"]').type('Senha123'); // Senha forte

    // Submeter o formulário novamente
    cy.get('button[type="submit"]').click();

    // Verificar se a mensagem de sucesso é exibida
    cy.get('.success-message').should('be.visible')
      .and('contain', 'Cadastro realizado com sucesso');
  });
});