const http = require('http');

const port = 8080;

const server = http.createServer((req, res) => {

    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('This is home Page. NGUYEN VIET NAM');
    } 
    
    else if (req.url === '/student') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('This is student Page. NGUYEN VIET NAM');
    } 
    
    else if (req.url === '/admin') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('This is admin Page. NGUYEN VIET NAM');
    } 
    
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Invalid Request!');
    }

});

server.listen(port, () => {
    console.log(`Node.js web server at port ${port} is running... NGUYEN VIET NAM`);
});
