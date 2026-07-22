
//Esse primeiro teste mostra o nome e os atributos de um personagem
const name = "Rain"
const clss = "bearer of the abyss"

//Vamos para os Atributos e Status

let level = 10;
let hp = 150;
let mp = 100;

//Status para verificar se o personagem está vivo ou morto

let isalive = true;

//Atributos do personagem

let str = 80;
let dex = 70;
let con = 90;
let int = 65;
let wis = 75;
let cha = 85;

//Mostrando os atributos no console

console.log(`Player Name: ${name}`)
console.log(`Player Class: ${clss}`)
console.log(`Player Level: ${level}`)
console.log(`Player Alive: ${isalive}`)
console.log(`Player HP: ${hp}`)
console.log(`Player MP: ${mp}`)
console.log(`Player STR: ${str}`)
console.log(`Player DEX: ${dex}`)
console.log(`Player CON: ${con}`)
console.log(`Player INT: ${int}`)
console.log(`Player WIS: ${wis}`)
console.log(`Player CHA: ${cha}`)


//Esse segundo teste mostra o dano recebido por um personagem e a perda de vida

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
}); 


rl.question("Damage received: ", (damage) => {
  hp = hp - Number(damage);
  console.log("The Player " + name + " now have " + hp + " health points");

if (hp <= 0) { 
  isalive = false;
  console.log(`the player ${name} is dead`);
} else {
  console.log(`the player ${name} is still alive`);
} 

rl.question("Heal received: ", (heal) => {
  hp = hp + Number(heal);
  console.log("The Player " + name + " now have " + hp + " health points after healing");

    rl.close(); 
});
});