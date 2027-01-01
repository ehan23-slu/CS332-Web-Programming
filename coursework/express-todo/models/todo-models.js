// Code for accessing an manipulating ToDo items

import { LoremIpsum } from "lorem-ipsum";

const priorities = ["low", "standard", "high"];

function getRandomInt(min, max) {
    return Math.floor(min) + Math.floor(Math.random() * Math.floor(max - min));
}

function randomPriority() {
    return priorities[getRandomInt(0, priorities.length)];
};

function randomDescription() {
    // create a LoremIpsum object to generate gobbledy gook
    const lorem = new LoremIpsum({
        sentencesPerParagraph: {
            max: 10,
            min: 4
        }, 
        wordsPerSentence: {
            max: 16,
            min: 4
        }
    });
    return lorem.generateSentences(1);
}

function getRandomDate() {
    // add random amount to current date
    const curr = new Date();
    return new Date(curr.valueOf() + getRandomInt(-1e9));
}

export function generateTodo() {
    return {
        desc: randomDescription(),
        due: getRandomDate(),
        priority: randomPriority(),
    };
};

