/* Q:- Create server using node.js at port no. 3000
and send response "Hello coder army" */

// import http module
const http = require('http');

// create server using http module + send response
const server = http.createServer((req,res)=>{
    res.end("Hello Coder Army");
});

// listen server at a port no and confirmed server started or not using console.log
server.listen(3000,()=>{
    console.log('Listening server at port no. 3000');
});

