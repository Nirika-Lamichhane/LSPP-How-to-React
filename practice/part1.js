
// arrow function
const greet = (name) => `Hello, ${name}!`;
console.log(greet("Nirika"));   

const square = x => x*x;
console.log(square(5));

// template literals comparison
const name = "Nirika";
console.log("Hello, " + name + "!"); // old way
console.log(`Hello, ${name}!`); // new way with template literals

// destructuring
const colors = ["red", "green", "blue"];

const first =colors[0]; // old way
console.log(first); // red
const [firsts, second, third] = colors; // new way with destructuring
console.log(firsts); // red
console.log(second); // green
console.log(third); // blue

// spread with arrays
const ar1 = [1, 2, 3];
const ar2 = [...ar1, 4, 5];
console.log(ar2);

// rest with objects
const person = { name: "Nirika", age: 30, city: "New York" };
const { name: personName, ...rest } = person;
console.log(personName);
console.log(rest);

// 