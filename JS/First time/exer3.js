let health = 100;
let mana = 50;
let stamina = 75;
let enemyHealth = 120;

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
}); 



rl.question("choose action (attack / mana / heal) ", (action) => {
    if (action === "attack") {
        rl.question("enter attack power: ", (power) => {
            stamina -= Number(power) * 0.5;
            let attackDmg = power * 2;

            console.log(`Attack damage dealt: ${attackDmg}`);

            console.log(`Stamina after attack: ${stamina}`);
              enemyHealth -= Number(attackDmg);

            if (stamina < power) {
                console.log("Not enough stamina for this attack!");
            }

                  if (enemyHealth <= 0) {
                 console.log("Enemy defeated!");
                 } else {
                console.log(`Enemy health: ${enemyHealth}`);
           
               }   

        
            rl.close();
        });
    } else if (action === "mana") {
        rl.question("enter mana cost: ", (cost) => {
            mana -= Number(cost);
            console.log(`Mana after using spell: ${mana}`);
              let spellDamage = Number(cost) * 2;
             
              console.log(`Spell damage dealt: ${spellDamage}`);
              enemyHealth -= spellDamage;
        


            if (mana < cost) {
                console.log("Not enough mana to cast this spell!");
            }
                 if (enemyHealth <= 0) {
                 console.log("Enemy defeated!");
                 } else {
                console.log(`Enemy health: ${enemyHealth}`);
           
               }   

            rl.close();
        }); 
    } else if (action === "heal") {
        rl.question("enter heal amount: ", (amount) => {
            health += Number(amount);
            let healcost = amount * 0.3;
            mana -= healcost;
            console.log(`Health after healing: ${health}`);
        if (amount > mana) {
            console.log("Not enough mana to heal!");
        }

            if (health > 100) {
                health = 100;
                console.log("Health is full!");

             } else if (amount <= 0) {
                console.log("Heal amount must be positive!");    
            }

            rl.close();
        });
    } else {
        console.log("Invalid action!");
        

        rl.close();

    }

});  