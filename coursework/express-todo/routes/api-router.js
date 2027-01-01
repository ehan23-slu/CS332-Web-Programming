// handle all routes under the /api path of the server
import express from "express";
import { generateTodo } from "../models/todo-models.js";

const router = express.Router();

// this defines a route within this router
// the path will get appended to wherever the router is bound
// in the application

router.get("/todos.json", (req, res) => { 
    // why not "api/todos.json"?
    // Because apiRouter is already mounted at /api 
    // in app.js (app.use("/api", apiRouter)), 
    // so Express automatically appends /todos.json 
    // to /api to form /api/todos.json.
    
    // make a bunch of random todo items
    const todos = Array.from({length: 10}).map(() => {
        return generateTodo();
    });
    res.json(todos);
});

// no need to use {}
export default router;