// 1. Mad Libs is a kid's game based on word substitutions. We can make one out of
//    any short text, like this first verse of the Alma Mater:

//    > Alma Mater, Old St. Lawrence,<br>
//    > We are singing now of thee.<br>
//    > May thy fair name dwell forever<br>
//    > In our fondest memory.

//    First we choose a few words to take out. Let's use these:
//    > Alma Mater, Old St. Lawrence,<br>
//    > We are ____ing now of thee.<br>
//    > May thy ____ name dwell forever<br>
//    > In our fondest ____.

//    We then ask someone to give us new words (of the right types, but with no
//    context) and plug them in to get a silly result:

//    ```
//    Enter a verb: float
//    Enter an adjective: fabulous
//    Enter a noun: noodles
   
//    Alma Mater, Old St. Lawrence,
//    We are floating now of thee.
//    May thy fabulous name dwell forever
//    In our fondest noodles.
//    ```

//    Write a program that behaves like this!  Name your program madlib.js. See if
//    you can get the spacing to come out just right.  Your Mad Lib should have 4-6
//    blanks. 

import prompt from "prompt-sync";

const input = prompt({sigint: true});

// ask the user for words to fill in the blanks
const verb = input("Enter a verb: ");
const adj = input("Enter an adjective: ");
const noun = input("Enter a noun: ");

// print out the mad lib
console.log(`Alma Mater, Old St. Lawrence,`);
console.log(`We are ${verb}ing now of thee.`);
console.log(`May thy ${adj} name dwell forever`);
console.log(`In our fondest ${noun}.`);