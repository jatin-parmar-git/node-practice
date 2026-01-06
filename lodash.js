const _ = require('lodash');

const items = [1, [2, [3, [4]]]];


const newItems = _.flattenDeep(items);
console.log(newItems);
console.log('Lodash is importeddd...');
console.log('App is running...');