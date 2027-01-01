// generate a random color pattern 
// (provide form fields to allow the user to choose dimensions of the grid)

// Group: Aaryesha, Eunjin
// reference: Used ChatGPT for code indentation, 
// guidance on styling the grid form, and 
// help writing code to generate random RGB colors

// find the form and the pattern container in the DOM
const form = document.querySelector("#pattern-form");
const pattern = document.querySelector("#pattern");

// add an event listener
form.addEventListener("submit", function(event) {
    
    event.preventDefault();

    // find the number of rows and columns from the form inputs
    const rows = Number(document.querySelector("#row").value);
    const columns = Number(document.querySelector("#column").value);

    // clear the pattern container before generating a new pattern
    pattern.innerHTML = "";

    // generate the grid of colored squares
    for (let row = 0; row < rows; row++) {
    const rowDiv = document.createElement("div");

    // use of flexbox to display color sqaures next to each other
    rowDiv.style.display = "flex";

    for (let col = 0; col < columns; col++) {
        const grid = document.createElement("div");

        // generate random RGB values for the color
        const red = Math.floor(Math.random() * 256);
        const green = Math.floor(Math.random() * 256);
        const blue = Math.floor(Math.random() * 256);

        // grid styling
        grid.style.width = "50px";
        grid.style.height = "50px";

        // get the square's background color using its random RGB values
        grid.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;

        rowDiv.appendChild(grid);
    }
       // Add the completed row to the pattern container
        pattern.appendChild(rowDiv);
    }
});