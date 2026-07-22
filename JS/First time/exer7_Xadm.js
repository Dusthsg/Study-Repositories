const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
    }); 
    
    const adm = false
    function random(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    // neste exercicio, refatorei o codigo do exer6_old.js para usar objetos para representar o jogador e o inimigo.
    //  melhorando a organizacao e legibilidade do codigo.
    //espero que isso facilite futuras expansoes e manutencoes do sistema de batalha.
    // e que funcione de primeira.
    //número de tentativas: 5
    
    
   let turn = 1;
 const player = {
        health: 100,
        mana: 100,
        turnLoop() {
            rl.question("Press enter to continue turn ", () => {
            enemy.enemyTurn(); // continua depois
        });

        },

        chooseAction() {
            
            rl.question("Choose action (attack / mana / heal): ", (action) => {
                if (action === "attack") {
                    rl.question("Enter attack power: ", (power) => {
                        let attackDmg = power * 2 - enemy.blockAmount;
                        enemy.health -= attackDmg;
                        console.log(`Attack damage dealt: ${attackDmg}`);
                        console.log(`Enemy health after attack: ${enemy.health}`);
                        this.turnLoop();
                        if (enemy.health <= 0) {
                            console.log("Enemy defeated!")
                            rl.close();
        
                        }
                 });
                       
                 
        
                } else if (action === "mana") {
                    rl.question("Enter mana cost: ", (cost) => {
                        if (player.mana >= cost) { 
                            player.mana -= Number(cost);
                            let spellDamage = Number(cost) * 2 - enemy.blockAmount;
                            enemy.health -= spellDamage;
                                console.log(`Spell damage dealt: ${spellDamage}`);
                                 console.log(`mana after using spell: ${player.mana}`);
                                  console.log(`Enemy health after mana attack: ${enemy.health}`);
                                } else {
                                 console.log("Not enough mana!");
                }
        
                if (enemy.health <= 0) {
                    console.log("Enemy defeated!");
                    rl.close();
                }
                this.turnLoop();
            });
        
        } else if (action === "heal") {
            rl.question("enter heal amount: ", (amount) => {
                player.health += Number(amount);
                let healcost = amount * 0.3;
                player.mana -= healcost;
                console.log(`Health after healing: ${player.health}`);
                if (amount > player.mana) {
                    console.log("Not enough mana to heal!");
                }
                
                if (player.health > 100) {
                    player.health = 100;
                    console.log("Health is full!");
                    
                } else if (amount <= 0) {
                    console.log("Heal amount must be positive!");    
                }
                this.turnLoop();
            });
            
        } else {
            console.log("Please choose a valid action: attack, mana, or heal.");
            this.chooseAction();  
        }  
        });
        
        }
    };




const enemy = {
    health: 150,
    blockAmount: 0,

enemyTurn() {
        console.log(`--- turn ${turn} | Enemy's Turn ---`);
        enemy.blockAmount = 0;
        let action = random(1, 3);
        if (action === 1) {
            let enemyAttackDmg = adm ? 100 : random(10, 25);
            player.health -= enemyAttackDmg;
            console.log(`Enemy attacks! Player health is now: ${player.health}`);
        } else if (action === 2) {
            enemy.blockAmount = random(5, 15);
            console.log(`Enemy blocks ${enemy.blockAmount} damage this turn!`);
        } else if (action === 3) {
            let enemyHeal = random(10, 25);
            enemy.health += enemyHeal;
            console.log(`Enemy heals for ${enemyHeal} health! Enemy health is now: ${enemy.health}`);
            if (enemy.health > 150) {
            enemy.health = 150;
           }
    
        }
        
        
        if (player.health <= 0) {
            console.log("Player has been defeated! Game Over.");
            rl.close();
         } else {
            turn++;
            console.log(`--- turn ${turn} | Player's Turn ---`);
           player.chooseAction();
        }
    } 
}
  

console.log (` --- turn ${turn} starts ---`);
turn++
player.chooseAction();