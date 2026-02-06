//Achar todas as ocorrências da palavra “car” ou “bus”

const text = "car bus bike carpool busstop";
const result = text.match(/\b(car|bus)\b/g);
console.log(result);
// ["car", "bus"]