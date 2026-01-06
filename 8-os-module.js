const os = require('os');
console.log(`App is running on host: ${os.hostname()}`);

const user = os.userInfo();
console.log(user);
console.log(`Uptime is ${os.uptime()} seconds`);

const currentOS = {
  name: os.type(),
  release: os.release(),
  totalMem: os.totalmem(),
  freeMem: os.freemem(),
};

console.log(currentOS);
