const { john, peter } = require('./names');
const sayHi = require('./5-util');
const data = require('./6-alternative-flavor');
require('./functioncalls');

console.log(data);

console.log(__dirname);

// setInterval(()=>{
//     console.log("Hello world");
// }, 1000);

// sayHi("Susan");
// sayHi(john);
// sayHi(peter);