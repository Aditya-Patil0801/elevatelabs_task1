const assert = require('assert');
const app = require('./index');

assert.strictEqual(typeof app, 'function', 'Express app should export a function');
console.log('All tests passed!');
