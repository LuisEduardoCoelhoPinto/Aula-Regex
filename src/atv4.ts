// Achar todas as palavras que terminam com “s”

const text = "casas livros sol mesas";
const result = text.match(/\w*s\b/gi);
console.log(result);
// ["casas", "livros", "mesas"]