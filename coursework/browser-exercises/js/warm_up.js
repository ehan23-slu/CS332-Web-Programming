"use strict";

// fizzbuzz function
const fizzBuzz = (n) => {
    if (n % 3 === 0 && n % 5 === 0) {
        return "fizzbuzz";
    }
    else if (n % 3 === 0) {
        return "fizz";
    }
    else if (n % 5 === 0) {
        return "buzz";
    }
    return n;
};

for (let i = 1; i <= 100; i++) {
    console.log(fizzBuzz(i));
}
// higher-order solution:
// underscore means "don't care"
Array.from(new Array(100), (_, idx) => idx + 1)
.map(fizzBuzz).forEach((n) => console.log(n));

// replace all the img with alt text
document.querySelectorAll("img").forEach( (img) => {
    const altText = img.alt;
    const altNode = document.createTextNode(altText);
    // replace by going to the parent, calling replaceChild, 
    // and pasing in our new node and the old node
    img.parentNode.replaceChild(altNode, img);
});

function insertListItems (parent, list) {
    list.forEach( (n) => {
        const node = document.createElement("li");
        node.innerText = n;
        return parent.appendChild(node);
    })
};

// Warm_Up for Lecture 10 - printout all the classes 
// offered in Fall 2026 in APR2
Array.from(document.querySelectorAll("#course-resultul li")
.map((course) => {
    console.log(course.querySelector("h3").innerText);
}));

