// importing named exports

import { add, subtract } from './math.js';

console.log(add(5, 3));
console.log(subtract(5, 3));

// importing default export
import calculator from './math.js';
console.log(calculator.add(10, 5));
console.log(calculator.subtract(10, 5));

// importing everything
import * as math from './math.js';
console.log("Math operations:",math);