// Warmup.js - predict the output BEFORE you run it
console.log(a); // undefined
var a = 5;
// Part B: first predict, then remove the // in front of the next line and run again.
// Read the error message carefully.
// console.log(b); // b not declared
let b = 10;
const original = [1, 2, 3];
const alias = original;
const copy = [...original];
alias[0] = 99;
console.log(original[0], copy[0]); // 99, 1
function makeCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}
const next = makeCounter();
next();
next();
console.log(next()); // 3
console.log(0 , '0', 0 == '0'); // 