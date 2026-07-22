const readline = require('readline');
const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
}); 



class Player {
    constructor() {   
        
        let name = "";
        let age = 0;
        this.age = Number(age);
        this.health = 500;
        this.mana = 300;
        this.stamina = 200;
    }
        
    askData(rl) { 

        rl.question("Enter player name: ", (inputName) => {
            this.name = inputName;
            rl.question("Enter player age: ", (inputAge) => {
                this.age = Number(inputAge);
                console.log(`Player ${this.name}, Age: ${this.age}`);
                console.log(`Health: ${this.health}, Mana: ${this.mana}, Stamina: ${this.stamina}`)
                rl.close();

            });
        });
    }
}


const p1 = new Player()
p1.askData(rl);
module.exports = { Player };


