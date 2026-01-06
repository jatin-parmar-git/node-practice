const http = require('http');

const server = http.createServer((req, res) => {
    if(req.url === '/') {
        // res.write('');
        res.end('Welcome to our homepage');
         return;
    }
    if(req.url === '/about') {
        res.end('Here is our short history');
        // res.end();
         return;
    } else {
        res.end(`<p>OOps! We can't seem to find the page you are looking for.</p><a href="/">back home</a>`);
        return
    }
});

//Event Emitter  - emit, on ,, subscribe, listen, respond to events
server.on('request', (req, res) => {
    console.log('Request event executed');
});

server.listen(3000, () => {
  console.log('Server is listening on port 3000');
});