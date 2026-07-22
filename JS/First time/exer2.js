const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
}); 



let health = 250;
let mana = 1000;
let stam = 500;
let str = 25
let int = 15;

console.log(`player has ${health} health points and ${mana} mana points`);

let Bdmg = 40;
function fisicalDamage(Bdmg, str) {
    let Tdmg = Bdmg + (str * 2);
    return Tdmg;
}

function magicalDamage(Bdmg, int) {
    let Tdmg = Bdmg + (int * 3);
    return Tdmg;
}



rl.question("Choose damage type (fisical/magical): ", (type) => {
    if (type === "fisical") {
        let Tdmg = fisicalDamage(Bdmg, str);
        console.log(`Total fisical damage: ${Tdmg}`);
        let staminaCost = 30;
        stam = stam - staminaCost;
        console.log(`Stamina after attack: ${stam}`);
        health = health - Tdmg;


    } else if (type === "magical") {
        let Tdmg = magicalDamage(Bdmg, int);
        console.log(`Total magical damage: ${Tdmg}`);
        let manaCost = 50;
        mana = mana - manaCost;
        console.log(`Mana after spell cast: ${mana}`);
        health = health - Tdmg;

    } else {
        console.log("Invalid damage type");

    }   


          console.log(`the player now has ${health} health points and ${mana} mana points`);
    rl.close();
});

