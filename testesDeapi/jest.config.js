module.exports = {
    // Habilita relatórios de cobertura de código
    collectCoverage: true,

    // Define os diretórios onde os testes serão procurados
    testMatch: ["**/tests/**/*.test.js"],

    // Ignora pastas ou arquivos específicos nos testes
    testPathIgnorePatterns: ["/node_modules/"],

    // Define o ambiente de teste (Node.js ou navegador)
    testEnvironment: "node",

    // Configurações adicionais, como transformadores para TypeScript ou Babel
    transform: {
        "^.+\\.js$": "babel-jest", // Exemplo para usar Babel
    },
};