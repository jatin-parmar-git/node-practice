var http = require('http');
var fs = require('fs');

http.createServer(function (req, res) {
    //Sync method to read file  
    // const data = fs.readFileSync('./content/result-sync.txt', 'utf8');
    // console.log(data.toString());

    //Async method to read file
    // fs.readFile('./content/result-sync.txt', 'utf8', function(err, data) {
    //     return res.end(data);
    //    console.log(data.toString());
    // });

    //Stream method to read file (read in chunks)
    const stream = fs.createReadStream('./content/result-sync.txt', 'utf8');
    stream.on('open', function(chunk) {
        stream.pipe(res);
       console.log(chunk.toString());
    });
    
    stream.on('error', function(err) {
       console.log(err);
    });

}).listen(3001);