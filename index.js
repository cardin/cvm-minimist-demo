'use strict';

const minimist = require('minimist');

const args = minimist(process.argv.slice(2));
console.log('cvm-minimist-demo args:', args);
