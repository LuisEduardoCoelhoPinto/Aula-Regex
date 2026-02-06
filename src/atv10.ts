//Extrair o conteúdo entre parênteses (ex.: (texto aqui))

const text = "Texto (exemplo aqui) e outro (teste)";
const result = [...text.matchAll(/\((.*?)\)/g)].map(m => m[1]);

console.log(result);
// ["exemplo aqui", "teste"]