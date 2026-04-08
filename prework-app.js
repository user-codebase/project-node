const os = require('os');

// console.log(os);
console.log('Platform: ', os.platform());
console.log('Arch: ', os.arch());

const userInfo = os.userInfo();
console.log('User Login: ', userInfo.username);