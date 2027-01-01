/*
 * Module todo.js
 * Code to manipulate the DOM for our basic todo app
 */

import { parseHTML } from "./html-utils.js";

export const Todo = function(desc, due, priority) {
    this.desc = desc;
    this.due = new Date(due);
    this.priority = priority;
};

Todo.prototype.overdue = function() {
    const now = new Date();
    return this.due < now;
};

// object to store all todo items;
const todos = {};
// mutable variable to count the number of todo items
// and use as a unique ID per todo item
let todoCounter = 0;

/**
 * Inject a table for todo items into the todo DOM element
 * @param {Element} todo 
 */
const injectTable = function(todo) {
    const tableHTML = `
        <table class="table" id="todo-table">
            <thead>
                <tr>
                    <th>Description</th>
                    <th>Priority</th>
                    <th>Due</th>
                    <th></th>
                </tr>
            </thead>
            <tbody id="todo-body">
            </tbody>
        </table>
    `;
    const table = parseHTML(tableHTML);
    todo.appendChild(table);
};

/**
 * Insert a todo item into the table (create the table if it doesn't exist)
 * @param {Todo} todoItem
 * @param {boolean} global is this a global todo?
 */
const insertTodo = function(todoItem, global=false) {
    // grab the container for the todo list
    const todo = document.querySelector("#todo");

    // check if the table exists yet
    if (!todo.querySelector("#todo-table")) {
        // table doesn't exist
        // create it!
        injectTable(todo);
    }

    // grab the table from the DOM
    const tableBody = todo.querySelector("#todo-body");

    // create a table row (tr) for the todo item
    // NOTE: the following has a major security hole
    // THIS IS BADDDDDD!!!!!!!!!
    // const row = parseHTML(`
    //     <tr>
    //         <td>${desc}</td>
    //         <td>${priority}</td>
    //         <td>${due}</td>
    //     </tr>
    // `);

    if (!global) {
        // update the local storage for this todo item
        const key = todoCounter++;
        // store the todo item into the todos object
        // what is wrong with todos.key = todoItem <--- sets the "key" property, not the number
        todos[key] = todoItem;

        localStorage.setItem("todos", JSON.stringify(todos));
    }
    


    const row = parseHTML(`
        <tr>
            <td class="todo-desc"></td>
            <td class="todo-priority"></td>
            <td class="todo-date"></td>
            <td><i class="bi bi-trash2-fill todo-remove" style="cursor: pointer"></i></td>
        </tr>    
    `);

    // grab the tr from the parsed row
    const tr = row.querySelector("tr");

    // safely assign the text to each cell
    tr.querySelector(".todo-desc").textContent = todoItem.desc;
    tr.querySelector(".todo-priority").textContent = todoItem.priority;
    
    // dataset property on an element contains all of the data- attributed
    // from the html tag
    const dateCell = tr.querySelector(".todo-date");
    dateCell.textContent = todoItem.due.toLocaleString();
    dateCell.dataset.timestamp = todoItem.due.getTime();

    // add a click handler for the trash can
    tr.querySelector(".todo-remove").addEventListener("click", (evt) => {
        evt.preventDefault();

        // remove this item from the storage todos
        delete todos[key];
        window.localStorage.setItem("todos", JSON.stringify(todos));

        // remove the tr from the DOM
        tr.remove();
    });

    // insert the row into the table body
    tableBody.appendChild(row);
};

// this is overkill because we're in a module
// but showing an example of making the "main" code wait
// until the DOM is loaded
window.addEventListener("DOMContentLoaded", () => {
    // the code inside this function will wait to run until
    // the DOMContentLoaded event has triggered

    // officially in a module we don't need this because
    // module execution is deferred until DOMContentLoaded
    // already

    // get the global todos and add them to the todo list
    fetch("/api/todos.json").then((resp) => resp.json()).then((data) => {
        // we now have access to the data from the the request
        // go through all objects in data and insert them
        Object.values(data).forEach((todo) => {
            insertTodo(new Todo(todo.desc, todo.due, todo.priority), true);
        });
    });

    // read from localstorage and inject all the todos into the page
    const existingTodosString = localStorage.getItem("todos");
    let existingTodos;
    // check if there is any data
    if (!existingTodosString) {
        // no data yet
        existingTodos = {};
    } else {
        existingTodos = JSON.parse(existingTodosString);
    }
    // go through all objects in existingTodos and insert them
    Object.values(existingTodos).forEach((todo) => {
        insertTodo(new Todo(todo.desc, todo.due, todo.priority));
    });

    // register an event listener to the form's submit event
    document.querySelector("#todo-form").addEventListener("submit", (evt) => {
        // use the event object to prevent default browser behavior
        evt.preventDefault();

        const form = document.querySelector("#todo-form");
        const desc = form.querySelector("#description");
        const due = form.querySelector("#due");
        const priority = form.querySelector("#priority");

        // create a todo item object
        const todoItem = new Todo(desc.value, due.value, priority.value);

        insertTodo(todoItem);

        // reset the form
        form.reset();
    });

    // create a check for overdue items
    setInterval(() => {
        // grab every date in the table and check for the ones that are
        // overdue
        Array.from(document.querySelectorAll(".todo-date")).filter((item) => {
            // keep overdue items (return true)
            const now = new Date();
            const due = new Date(Number(item.dataset.timestamp));
            return due < now;
        }).map((item) => {
            // return the parent tr
            return item.parentElement;
        }).forEach((tr) => {
            // apply some styling to the tr to highlight it
            tr.classList.add("table-danger");
        });
    }, 5000);
});
