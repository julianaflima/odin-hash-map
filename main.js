import { HashMap } from "./hashmap.js";


const test = new HashMap();

test.set('apple', 'red')
test.set('banana', 'yellow')
// test.set('carrot', 'orange')
// test.set('dog', 'brown')
// test.set('elephant', 'gray')
// test.set('frog', 'green')
// test.set('grape', 'purple')
// test.set('hat', 'black')
// test.set('ice cream', 'white')
// test.set('jacket', 'blue')
// test.set('kite', 'pink')
// test.set('lion', 'golden')
// test.set('moon', 'silver')
console.log(test.gett());

console.log(test.get('gray'));
// console.log(test.has('pink'));
// console.log(test.remove('white'));
// console.log(test.clear());
// console.log(test.keys());
// console.log(test.values());
// console.log(test.entries());

// console.log(test.gett());


// test.set('apple', 'red');
// console.log('first: ');
// console.log(test.gett());

// test.set('strawberry', 'red'); // this won't go through the loop because the previous next == null
// console.log('second: ');
// console.log(test.gett());


// // up to here it's just relacing
// test.set('cranberry', 'red');
// console.log('third: ');
// console.log(test.gett());


// test.set('ottoman', 'yellow');
// console.log('fourth: ');
// console.log(test.gett());

// test.set('carrot', 'orange');
// console.log('fifth: ');
// console.log(test.gett());

// test.set('dog', 'brown');
// console.log('sixth: ');
// console.log(test.gett());

// test.set('elephant', 'gray');
// console.log('seventh: ');
// console.log(test.gett());

// test.set('frog', 'green');
// console.log('eight: ');
// console.log(test.gett());

// test.set('grape', 'purple');
// console.log('nineth: ');
// console.log(test.gett());

// test.set('hat', 'black');
// console.log('tenth: ');
// console.log(test.gett());

// test.set('ice cream', 'white')
// console.log('tenth: ');
// console.log(test.gett());

// test.set('jacket', 'blue')
// console.log('tenth: ');
// console.log(test.gett());

// test.set('kite', 'pink')
// console.log('tenth: ');
// console.log(test.gett());

// test.set('lion', 'golden')
// console.log('tenth: ');
// console.log(test.gett());