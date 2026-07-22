const readline = require("readline");

let vida = 100;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Vida atual:", vida);

rl.question("Dano recebido: ", (dano) => {
  vida = vida - Number(dano);

  console.log("Vida restante:", vida);
  rl.close();
});
