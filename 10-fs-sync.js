const {readFileSync, writeFileSync} = require('fs');
console.log('1. start');
const first = readFileSync('./content/first.txt', 'utf8');
const second = readFileSync('./content/second.txt', 'utf8');

console.log('2.',first, second);

writeFileSync(
  './content/result-sync.txt',
  `Here is the result: ${first}, ${second}`,
  {flag: 'a'}
);
console.log('3. done with this task');
console.log('4. starting the next one');




