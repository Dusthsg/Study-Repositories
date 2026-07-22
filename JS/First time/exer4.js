let health = 100;
let enemyHealth = 150;
let turn = 1;



while (health > 0 && enemyHealth > 0) {
    console.log(`--- Turn ${turn} ---`);

    enemyHealth -= 20;
    console.log(`Enemy health after attack: ${enemyHealth}`);

    if (enemyHealth <= 0) {
        console.log("Enemy defeated!");
        break;
    }       


    health -= 10;
    console.log(`Player health after enemy attack: ${health}`);

    if (health <= 0) {
        console.log("Player defeated!");
        break;
    }               

    turn++;
}   
  