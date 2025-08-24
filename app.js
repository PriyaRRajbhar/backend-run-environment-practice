const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<h2>Hello World From Node.js</h2>');
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});