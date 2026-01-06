// const { error } = require('console');
const { readFile, writeFile, read } = require('fs');
console.log('start');
readFile('./content/first.txt', 'utf-8', (error, data) => {
    if (error) {
        console.log(error);
        return;
    }
    console.log(data);
    const first = data;
    // return data;
    readFile('./content/second.txt', 'utf-8', (error, data) => {
        if (error) {
            console.log(error);
            return;
        }
        console.log(data);
        const second = data;
        writeFile('./content/result-async.txt',
            `Here is the result: ${first}, ${second}`, (error, result) => {
                if (error) {
                    console.log(error);
                    return;
                }
                console.log("done with this task");
            });
    });
});
console.log('starting next task');

// const second = readFileSync('./content/second.txt', 'utf8');