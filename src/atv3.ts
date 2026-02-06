//Identificar palavras que começam com a letra “b”

const text = "bola banana casa barco";
const result = text.match(/\bb\w*/gi);
console.log(result);
// ["bola", "banana", "barco"]