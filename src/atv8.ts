//Identificar todas as palavras que começam com letra maiúscula

const text = "Brasil Argentina chile Peru";
const result = text.match(/\b[A-Z]\w*/g);
console.log(result);
// ["Brasil", "Argentina", "Peru"]