const readline = require('readline');
const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});





class character {
    constructor(name, health, mana, stam) {
        this.name = String(name);
        this.health = health;
        this.mana = mana;
        this.stam = stam;
    }
    isAlive() {
        return this.health > 0;
    }

}


class Player extends character {
    constructor(name = null, health, mana, stam) {
        super(name, health, mana, stam);
        }


     isReady() {
        return this.name !== null;
    }

     reqData(rl) {
            rl.question("Enter player name: ", (inputName) => {
                this.name = inputName;
                if (this.name !== null) {
                    console.log(`Player name set to: ${this.name}`);
                }
                else {
                    console.log("Name cannot be null.");
                    this.reqData(rl);
                }
                rl.question("Enter player age: ", (inputAge) => {
                    this.age = Number(inputAge);
                    console.log(`Player ${this.name}, Age: ${this.age}`);
                    console.log(`Health: ${this.health}, Mana: ${this.mana}, Stamina: ${this.stam}`)
                    rl.close();
                });
            });
    }
}


class Enemy extends character {
    constructor(name, health, stam) {
        super(name, health, stam);
    }
}


const p1 = new Player(null, 500, 300, 200);
p1.reqData(rl);