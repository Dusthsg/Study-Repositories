const fs = require("fs")

const readline = require('readline');
const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

class Character {
   constructor(name, lvl, health, stam) {
      this.name = name;
      this.lvl = lvl;
      this.health = health;
      this.stam = stam
   }
}

class Player extends Character {
    constructor(name = null, lvl = 0, maxExp = 0, exp = 0, health = 100, stam = 100, mana = 100) {
        super(name, lvl, health, stam);
        this.maxExp = maxExp
        this.exp = exp
        this.mana = mana;
    }
    
    static loadgame() {
        const file = fs.readFileSync("save.json", "utf-8");
        const data = JSON.parse(file);
    
        const player = new Player(data.name);
        player.name = data.name
        player.lvl = data.lvl;
        player.maxExp = data.maxExp;
        player.exp = data.exp;
        player.health = data.health;
        player.stam = data.stam;
        player.mana = data.mana;
    
    
          console.log(`Player stats\n Name: ${player.name}\n lvl : ${player.lvl}\n Exp for the Next Level: ${player.maxExp}\n Exp: ${player.exp}\n Health: ${player.health}\n Stamina: ${player.stam}\n Mana: ${player.mana}`)
          rl.close()
        return player;
    }

    start(rl) {
     rl.question("choose a option, new save/ load: ", (importData) => {
          if (importData === "new save") {
           this.askData(rl)
          } else if (importData === "load") {
           Player.loadgame();

         } else {
            console.log(`Null - choose a option`)
            this.start(rl)
         }
     });
   }



    save(rl) {
       rl.question("Save the character? yes/no : ", (imputChoose) => {   
           if (imputChoose === "yes") {
             const saveData = JSON.stringify(this, null, 2);
               fs.writeFileSync("save.json", saveData);
                console.log("game saved");
                rl.close()

            } else if (imputChoose === "no") {
              console.log("unsaved file");
              rl.close();

             } else {
                  console.log("option invalid");
                    this.save(rl);
               
             }
          });
       }

    askData(rl) {
        rl.question("Enter player name: ", (imputName) => {
            if (imputName.trim() !== "") {
                this.name = imputName;
                 console.log(`The player name set to ${this.name} `);
                   this.save(rl)

            } else {
                console.log(`Name cannot be Null`);
                this.askData(rl)
            
            }
        });
    }



};



 



const p1 = new Player()
p1.start(rl)
