// Valide endereços de e-mail simples (ex.: teste@exemplo.com)

const email = "teste@exemplo.com";
const regex = /^[\w.-]+@[\w.-]+\.\w{2,}$/;

console.log(regex.test(email));
// true