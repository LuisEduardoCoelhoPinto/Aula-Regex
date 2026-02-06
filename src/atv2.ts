//Localizar todos os números (ex.: 123, 45, 6789)

const text = "Tenho 12 maçãs e 345 laranjas";
const result = text.match(/\d+/g);
console.log(result);
// ["12", "345"]