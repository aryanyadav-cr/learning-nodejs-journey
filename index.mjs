// import{add , subtract} from './app.mjs';

// console.log(add(5, 3));
// console.log(subtract(5, 3));



// const figlet = require("figlet");

// figlet("Hello!!", function (err, data) {
//     if (err) {
//         console.log("Something went wrong...");
//         console.dir(err);
//         return;
//     }
//     console.log(data);
// });

// import http module
const http = require('http');

// create server
const server = http.createServer((req, res) => {
    res.write('Hello, this is my first Node.js server!');
    res.end();
});

// start server
server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});