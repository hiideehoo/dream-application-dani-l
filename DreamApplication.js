/*
Please forgive me.
I got carried away with this script.
I hope you enjoy!
*/

/*
CONST activate readline

LET establish variables
    player stats

CLASS establish parent
    combat KEY
        WHILE loop combat until enemy or player dies
        IF enemy dies, collect loot
CLASS establish childs
    rat
    bear

WHILE gameplay loop until bear dies
    SWITCH choose directions
        CASE east rat.KEY
        CASE west bear.KEY
        CASE north loot
            IF FALSE
                LET array = []
                array.push()
                TRUE
        CASE south peddler
            IF FALSE
                IF no loot, no trade
                ELSE loot for spear
                TRUE

IF bear dies, end loop
*/

// Activating readline
const readline = require('readline-sync');

// Defining variables using camelCase // (Values, Data Types, and Operations)
let playerHP = 20;
let playerStrength = 5;
// Left array empty to be filled later (Building Arrays)
let playerInventory = [];
let chestFound = false;

// Created class to make child classes + new objects with inherited traits (Creating and Using Objects)
class Enemy {
    constructor(type, strength, loot, health) {
        this.type = type;
        this.strength = strength;
        this.loot = loot;
        this.health = health;
    }
    spawn() {
        console.log(`A wild ${this.type} appears!`);
        // Using while and if/else, checking conditions to properly loop (Control Structures and Logic)
        while (this.health > 0 && playerHP > 0) {
            this.health -= playerStrength;
            if (this.health < 0) this.health = 0;
            console.log(`You hit for ${playerStrength} damage. The ${this.type} has ${this.health}HP left.`);

            playerHP -= this.strength;
            if (playerHP < 0) playerHP = 0;
            console.log(`The ${this.type} hits you for ${this.strength} damage. You have ${playerHP}HP left.`);
        }
        if (this.health === 0 && playerHP === 0) console.log(`You defeated the bear, but at the cost of your life.`);
        if (playerHP === 0) {
                console.log("You've been defeated.");
                return;
            } else if (this.health === 0 && playerHP > 0) {
            console.log(`You defeated the ${this.type} and collected ${this.loot}.`); 
            playerInventory.push(this.loot);
        }
        
    }
}

// Enemy types
class Rat extends Enemy {
    constructor() {
        super("rat", 2, "some rat meat", 8);
    }
}
class Bear extends Enemy {
    constructor() {
        super("bear", 8, "a bear pelt", 25);
    }
}
const rat = new Rat("rat");
const bear = new Bear("bear");

// Using template literals for more legible scripting and readline for user interfact (Stringing Characters Together)
let playerName = readline.question(`What is your name?\n> `);
console.log(`Greetings, ${playerName}. You have 20HP.`);

// Direction scenarios
while (bear.health > 0 && playerHP > 0) {
    let direction = readline.question(`...\nDo you want to go north, east, west, or south?\n> `);
    switch (direction) {

        // Spawning enemies east and west; starting combat
        case "east": rat.spawn(); break;
        case "west": bear.spawn(); break;

        // Finding loot up north
        case "north": 
            if (chestFound === false) {
                // Accessing info from one array and adding data to another (Using Arrays)
                let lootTable = ["some gold", "some silver", "a necklace", "a ring", "a crown", "a pair of boots", "a nice dress"];
                let foundLoot = lootTable[Math.floor(Math.random()*lootTable.length)];
                console.log(`You found ${foundLoot} out in an abandoned chest!`);
                playerInventory.push(foundLoot);
                chestFound = true;
            } else console.log(`Nothing to see here.`)
            break;

        // Interaction with peddler down south
        case "south":
            if (playerInventory.length !== 0 && playerStrength !== 15) {
                console.log(`A peddler offers you a spear in exchange for ${playerInventory[0]}.`);
                let trade = readline.question(`Do you make the trade? (y/n)\n> `);
                if (trade === "y") {
                    console.log(`You trade ${playerInventory[0]} for a spear. You gain +10 to your damage.`);
                    playerInventory.shift(playerInventory[0]);
                    playerStrength = 15;
                } else console.log(`The peddler is most displeased.`);
            } else console.log(`You find a peddler who's not interested in doing business with you.`);
            break;

        default:
            console.log(`Please pick a valid direction.`); break;
        }
}

// end condition
if (bear.health === 0 && playerHP > 0) console.log("You win!!!");
return;