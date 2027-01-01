// demonstrate how we can use built-in library packages
// to build a standalone webserver

import { createServer } from "http";

const server = createServer((request, response) => {
    // read information about the HTTP request
    // and modify the response before sending it back
    // to the connected machine

    // write the response header
    response.writeHead(200, {
        "content-type": "application/json"
    });

    if (request.url === "/info") {
        response.write(JSON.stringify({
            name: "Basic App",
            language: "JavaScript",
            quality: "Questionable",
            professor: "unhinged"
        }))
    } else {
        response.write(JSON.stringify({
            url: request.url

        }));
    }

    // indicate the response is completely written
    response.end();
  
});

// listen for incoming requests on port 8000;
server.listen(8000);