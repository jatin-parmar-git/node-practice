const EventEmitter = require('events');

const customEmitter = new EventEmitter();

customEmitter.on('response', () => {
    console.log(`data received successfully`);
});

customEmitter.emit('response');


customEmitter.on('response1', (name, id) => {
    console.log(`data received successfully user ${name} with id: ${id}`);
});

customEmitter.emit('response1', "Jatin", 31);