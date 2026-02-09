// Day 01: Create Server in Node.js

// Firstly need to import "http" module to create "server":
// Will import it using "require":-
const http = require('http');

// Will use this "http" to create server:-
const server = http.createServer((req,res)=>{

    res.end("Hello Mohammad Umar"); // send some response to user

});

// Here, above we are sending some response to user.
/* Here there will be 2 arguments req, res which will handle
using callback fn */

/* Now, need to listen the request on a port number, so that
request can be fullfill :- */

server.listen(4000,()=>{
    console.log("Listening at port no. 4000");
})

// Now, will start/ host server at our system: just run our index.js file using node.js.
// Then, just type: localhost:4000 at browser, will got our response from the server.


