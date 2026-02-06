//Encontrar todas as sequências de 3 dígitos seguidos (ex.: 456, 789)

const text = "Códigos: 123 45 6789 456";
const result = text.match(/\b\d{3}\b/g);
console.log(result);
// ["123", "456"]