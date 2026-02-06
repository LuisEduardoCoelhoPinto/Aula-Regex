//Localizar palavras com exatamente 4 letras

const text = "casa bola sol lua pedra";
const result = text.match(/\b\w{4}\b/g);
console.log(result);
// ["casa", "bola"]