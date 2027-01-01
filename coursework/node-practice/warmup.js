// Create a Node.js program that:

//   * Asks the user for the number of times to flip a coin
//   * Asks the user for the probability the coin lands heads side up as a decimal
//     (0.5 would mean there is a 50% chance that the coin lands heads up). 
//   * Flips the coin the specified number of times, tracking the number of times
//     the coin lands on heads or tails.
//   * Prints out the number of times the coin landed heads up and tails up.

// HINT: If you can generate a random number in the range [0.0 - 1.0) [inclusive,
// exclusive), then you can simulate an event occurring with a probability, p,
// using:

// ```js
// if (random_number < p) {
//   // the event happened
// } else {
//   // the event did not happen
// }
// ```

import prompt from "prompt-sync";

const input = prompt({sigint: true});

// // Ask the user for the number of flips and the probability of heads
// const numFlips = input("Enter the number of times to flip the coin: ");
// const p = input("Enter the probability of the coin landing heads up: ");

// // Set variables for heads and tails
// const heads = 0;
// const tails = 0;

// // Flip the coin
// for (let i = 0; i < numFlips; i++) {
//     if (Math.random() < p) {
//         // heads up
//         heads++;
//     } else {
//         // tails up
//         tails++;
//     }
// }

// // Print out the number of times the coin landed heads up and tails up
// console.log(`The coin flipped ${numFlips} times and landed heads up ${heads} times while tails up ${tails} times.`);


const flips = parseInt(input("How many flips? "));
const prob = parseFloat(input("Probability of heads? "));

const results = Array.from({length: flips}, () => Math.random() < prob);

console.log(`heads: ${results.filter((i) => i === true).length}`);
console.log(`tails: ${results.filter((i) => i === false).length}`);

// === compares values without implicit type conversion, 
// making comparisons more predictable 
// and helping prevent unexpected bugs