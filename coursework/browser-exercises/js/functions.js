"use strict";
// allowed more valid syntax and better error checking

// example of function syntax and usage in javascript

function f2c(f) {
    // calculate c
    const c = 5 / 9 * (f - 32);
    return c;
};

// anonuymous funciton expression bound
// to a variable
const sayHello = function() {
    console.log("Hello");
};

// arrow notation syntax
const invert = (num) => 1/num;

const c2f = (c) => {
    const f = 9 / 5 * c + 32;
    return f;
};

// examples of higher order functions (use funcitons as data)
// wait 10sec then say Hello
setTimeout(sayHello, 10000);
console.log("done");

const tick = setInterval(() => console.log("tick"), 500);
// stop ticking after 5 seconds
setTimeout(() => clearInterval(tick), 5000);


// funciton draw triangle of pounds
function drawTriangle(n) {
    for (let i = 1; i <= n; i++){
        console.log("#".repeat(i));}};
drawTriangle(3);

// function draw Grid of pounds
const drawGrid = (n) => {
    for (let i = 1; i <= n; i++) {
        if ((i % 2) == 1) {
            console.log(" # #");
        } else {
            console.log("# # ");}}};
drawGrid(4);

const showArgs = function(a,b) {
    // the arguments variable is only in scope for a function using 
    // the function keyword (either annoymous or hoisted)
    console.log(`formally defined: ${a}, ${b}`);
    console.log(`total arguments passed: ${arguments.length}`);
    console.log(`third arguments: ${arguments[2]}`);
};

showArgs(1,2,3,4,5);

// modern javascript
const showArgs2 = (a, b, ...extra) => {
    console.log(`formally defined: ${a}, ${b}`);
    console.log(`remaining arguments: ${extra.length}`);
    console.log(`remaining arguments: ${extra}`);
};

showArgs2(10, 11, 12, 13, 14, 15);

// Lecture 8 practice problems
const numbers = [1, 5, 6, 7, -4, 0, 99, 56, 45, -33, 2, 1, 0, 33];
const words = ["story", "radiate", "guiltless", "use", "secretive", "noiseless", "fearless", "subsequent", "death", "flippant", "distribution", "drag", "tense", "bed", "frightened", "impartial", "magnificent", "birthday", "stroke", "public", "half", "reaction", "noisy", "doubtful", "certain", "land", "blue-eyed", "certain", "blush", "panicky", "bounce", "fire", "pale", "sail", "beds", "exclusive", "future", "dinosaurs", "macho", "bored"];

/*
* 1. Filter out all the odd numbers
* 2. Sort numbers in ascening order (array.sort)
* 3. Sort numbers in descending order
* 4. Sort all odd numbers followed by evens
* 5. Double all numbers
* 6. Get sum of all numbers
* 7. Get all even length words
* 8. Sort all words alphabetiacally
* 9. Say "hello" to every word
* 10. create a string of comma-seperated words
* 11. find if at least one word has an "1" (ell) ... some
* 12. find if all words have an "a" ... every
*/

// note:
// b first with +
// a first with -
// no change with 0

// 1. Get all even numbers
const oddNumOut = numbers.filter ((n) => n % 2 === 0);
console.log(oddNumOut);

// 2. Sort numbers in ascending order
const sortNumAsc = numbers.sort((a,b) => a - b);
console.log(sortNumAsc)


// 3. Sort numbers in descending order
const sortNumDesc = numbers.sort((a,b) => b - a);
console.log(sortNumDesc);


// 4. Sort all odd numbers followed by evens
const OddbyEven = numbers.sort((a,b) => {
    // case 1: a is odd 
    // b is even
    if (a % 2 !== 0 && b % 2 === 0) {
        return -1 // a(odd) first
    } 
    // case 2: a is even
    // b is odd
    else if (a % 2 === 0 && b % 2 !== 0) {
        return 1 // b(odd) fist
    } 
    // case 3: both are either even or odd
    return 0 // then leave it
});
console.log(OddbyEven);
 

// 5. Double all numbers
const doubleDouble = numbers.map((n) => n * 2);
console.log(doubleDouble)


// 6. Get sum of all numbers
const sumNum = numbers.reduce((acc, n) => acc + n, 0);
console.log(sumNum);


// 7. Get all even-length words
const evenLength = words.filter((word) => word.length % 2 === 0);
console.log(evenLength);


// 8. Sort all words alphabetically
const sortedWords = words.sort();
console.log(sortedWords);


// 9. Say "hello" to every word
const hellowords = words.map((word) => "hello " + word);
console.log(hellowords);


// 10. Create a String of comma-separated words
const commaSeperate = words.join(", ");
console.log(commaSeperate);


// 11. Find if at least one word has an "l" > some
// it will return true if any word contains "l"
const containL = words.some((word) => word.includes("l"));
console.log(containL);


// 12. Find if all words have an "a" > every
const containAAll = words.every((word) => word.includes("a"));
console.log(containAAll);



// 13. print out the length of the words that have an odd # of characters

// filter out words with even # of char 
// map to get the length of each word which has odd # of chars
// foreach to console.log

const oddLength = words.filter((word) => word.length % 2 === 1).map((word) => word.length).forEach((word) => console.log(word));

