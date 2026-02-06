// Encontrar todas as ocorrências da palavra “dog” em um texto

const text = "dog dogma hotdog dog";
const result = text.match(/\bdog\b/g);
console.log(result);
// ["dog", "dog"]