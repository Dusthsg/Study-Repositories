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
    
   static load() {
      if (!fs.existsSync("save.json")) {
        console.log("No save found.");
        rl.close()
          return null;
     }

        const file = fs.readFileSync("save.json", "utf-8");
        const data = JSON.parse(file);

           if (data.meta.version !== 1) {
           console.log("Save version incompatible.");
           rl.close()
          return null;
    }
    const player = new Player();
     player.name = data.player.name;

    const stats = data.player.stats;
       player.health = stats.health;
        player.mana = stats.mana;
         player.stam = stats.stam;
          player.lvl = stats.level
           player.maxExp = stats.maxExp
            player.exp = stats.exp

            console.log(`Player stats\n Name: ${player.name}\n lvl : ${player.lvl}\n Exp for the Next Level: ${player.maxExp}\n Exp: ${player.exp}\n Health: ${player.health}\n Stamina: ${player.stam}\n Mana: ${player.mana}`)
          rl.close()
  return player;
}


    start(rl) {
     rl.question("choose a option, new save/ load: ", (importData) => {
          if (importData === "new save") {
           this.askData(rl)
          } else if (importData === "load") {
           Player.load();

         } else {
            console.log(`Null - choose a option`)
            this.start(rl)
         }
     });
   }




     save(rl) {
       rl.question("Save the character? yes/no : ", (imputChoose) => {   
           if (imputChoose === "yes") {
          const data = {
             meta: {
            version: 1,
            lastPlayed: new Date().toISOString()
               },
             player: {
             name: this.name,
               stats: {
                level: this.lvl,
                health: this.health,
                mana: this.mana,
                stam: this.stam,
                maxExp: this.maxExp,
                exp: this.exp
               }
            }
        };

      fs.writeFileSync(
       "save.json",
         JSON.stringify(data, null, 2));

         console.log("Save created.");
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
