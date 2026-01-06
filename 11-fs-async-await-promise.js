const {readFile, writeFile} = require('fs');
const util = require('util');
const readFilePromise = util.promisify(readFile);
const writeFilePromise = util.promisify(writeFile);

const start = async () => {
    try {
        /**
         * call getText function to get text data and handle promise (wait for other to complete)
         * const first = await getText('./content/first.txt');
         * const second = await getText('./content/second.txt');
        */

        //using util.promisify to get file content and handle promise
        const first = await readFilePromise('./content/first.txt', 'utf-8');
        const second = await readFilePromise('./content/second.txt', 'utf-8');
        await writeFilePromise('./content/result-async-await-promise.txt',
            `Here is the result: ${first}, ${second}`,
            { flag: 'a'}
        );
        console.log("done with this task");
        console.log(first, second);
    } catch (error) { 
        console.log(error);
    }
};
start();

//Function to get text data from file and return promise
/**
const getText = (path) => {
    return new Promise((resolve, reject) => {
        readFile(path, 'utf-8', (error, data) => {
            if (error) {
                reject(error);
                return;
            } else {
                resolve(data);
            }
        });
    });
};
*/


//Calling getText function and handling promise to get file content(dont wait for other to complete)
/**
const first = getText('./content/first.txt')
    .then((result) => console.log(result))
    .catch((error) => console.log(error));
const second = getText('./content/second.txt')
    .then((result) => console.log(result))
    .catch((error) => console.log(error));
console.log(first, second);
*/