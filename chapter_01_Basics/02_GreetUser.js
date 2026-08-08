// This program asks the user to type their name, then greets them.

const readline = require("readline");

// Create an interface that can read from the keyboard (input)
// and write to the terminal (output).
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// rl.question() prints the prompt, then waits for the user to type
// something and press Enter. Whatever they typed becomes "name".
rl.question("What is your name? ", (name) => {
  console.log(`Hello, ${name}!`);
  rl.close(); // stop listening for input, so the program can exit
});
