const http = require('http');
const fs = require('fs'); // Add this line
const path = require('path'); // Add this line
import hello from './hello.js';


//create a server
const server = http.createServer((req, res) => {
    //response header
    res.writeHead(200, {'Content-Type':'text/html'});

    //handle different routes
    if(req.url === '/home.html'){
        fs.readFile(path.join(__dirname, 'hello.html'), (err, data) => {
            if(err) {
                res.writeHead(404, {'Content-Type': 'text/html'});
                res.end('<h1>File Not Found</h1>');
            } else {
                res.writeHead(200, {'Content-Type': 'text/html'});
                res.end(data); // Send the actual file content
    }
    else if(req.url === '/about'){
        res.end('<h1>About Us Page</h1>');
    }
    else{
        res.writeHead(404, {'Content-Type':'text/html'});
        res.end('<h1>Page Not Found</h1>');
    }
});

// start the server
server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
})