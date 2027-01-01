// main server program 

import express from "express";

import apiRouter from "./routes/api-router.js";

const app = express();

// configure app to use a static router
// when something is requested, look in a given
// folder for that file and return it as the
// response
app.use(express.static("public"));
// adv of static files - speed

app.get("/", (req, res) => {
    // redirect to the todo.html front-end
    res.redirect("/todo.html");
});

// use the API Router to handle all paths under /api
app.use("/api", apiRouter);

const server = app.listen(3001);
server.on("listening", () => {
    console.log(`Listening on ${server.address().port}.`);
});