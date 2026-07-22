const rl = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    }); 

 // neste exercicio, implementei um sistema de batalha simples entre um jogador e um inimigo.
 // o jogador pode escolher entre atacar, usar mana para um ataque magico, ou se curar.
 // o inimigo tem a capacidade de atacar, bloquear dano, ou se curar aleatoriamente.
 // o jogo continua em turnos ate que o jogador ou o inimigo seja derrotado.


let PlayerHealth = 100;
let enemyHealth = 150;
let mana = 100;
let turn = 1;
let blockAmount = 0;


function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function chooseAction() {
    
    rl.question("Choose action (attack / mana / heal): ", (action) => {
        if (action === "attack") {
            rl.question("Enter attack power: ", (power) => {
                let attackDmg = power * 2 - blockAmount;
                enemyHealth -= attackDmg;
                       console.log(`Attack damage dealt: ${attackDmg}`);
                console.log(`Enemy health after attack: ${enemyHealth}`);
                turnLoop();
                if (enemyHealth <= 0) {
                    console.log("Enemy defeated!")
                    rl.close();

                    }
         });
               


        } else if (action === "mana") {
            rl.question("Enter mana cost: ", (cost) => {
                if (mana >= cost) { 
                    mana -= Number(cost);
                    let spellDamage = Number(cost) * 2 - blockAmount;
                    enemyHealth -= spellDamage;;
                        console.log(`Spell damage dealt: ${spellDamage}`);
                         console.log(`Mana after using spell: ${mana}`);
                          console.log(`Enemy health after mana attack: ${enemyHealth}`);
                } else {
                         console.log("Not enough mana!");
        }

        if (enemyHealth <= 0) {
            console.log("Enemy defeated!");
            rl.close();
        }
        turnLoop();
    });

} else if (action === "heal") {
    rl.question("enter heal amount: ", (amount) => {
        PlayerHealth += Number(amount);
        let healcost = amount * 0.3;
        mana -= healcost;
        console.log(`Health after healing: ${PlayerHealth}`);
        if (amount > mana) {
            console.log("Not enough mana to heal!");
        }

        if (PlayerHealth > 100) {
            PlayerHealth = 100;
            console.log("Health is full!");
            
        } else if (amount <= 0) {
            console.log("Heal amount must be positive!");    
        }
        turnLoop();
    });
    
} else {
    console.log("Please choose a valid action: attack, mana, or heal.");
    chooseAction();  
     }  
});

}

function enemyTurn() {
    console.log(`--- turn ${turn} | Enemy's Turn ---`);
    blockAmount = 0;
    let action = random(1, 3);
    if (action === 1) {
        let enemyAttackDmg = random(15, 25);
        PlayerHealth -= enemyAttackDmg;
        console.log(`Enemy attacks! Player health is now: ${PlayerHealth}`);
    } else if (action === 2) {
        blockAmount = random(5, 15);
        console.log(`Enemy blocks ${blockAmount} damage this turn!`);
    } else if (action === 3) {
        let enemyHeal = random(10, 25);
        enemyHealth += enemyHeal;
        console.log(`Enemy heals for ${enemyHeal} health! Enemy health is now: ${enemyHealth}`);
       if (enemyHealth > 150) {
        enemyHealth = 150;
       }

    }
    
    
    if (PlayerHealth <= 0) {
        console.log("Player has been defeated! Game Over.");
        rl.close();
     } else {
        turn++;
        console.log(`--- turn ${turn} | Player's Turn ---`);
       chooseAction();
    }
} 

 function turnLoop() {
    rl.question("Press enter to continue turn ", () => {
    enemyTurn(); // continua depois
 });
   
}

console.log (` --- turn ${turn} starts ---`);
turn++
    chooseAction();