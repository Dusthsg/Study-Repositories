const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
}); 



function turnLoop() {
  rl.question("Press enter to continue turn ", () => {
    console.log("Turn happens");
    turnLoop(); // continua depois
  });
}

turnLoop();