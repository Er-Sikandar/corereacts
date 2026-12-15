/**
 * Import and Export are used to share code between multiple JavaScript files.
 * There are two main types:
 * 1. Named Export / Import
 * 2. Default Export / Import
 */

// Named Export/Import - You can export multiple variables, functions, and classes from one file.


import { name, add, subtract } from './math.js';

console.log(name);
console.log(add(10, 20));
console.log(subtract(20, 10));

// Default Export - A file can have only one default export.

import User from './user.js';

User();