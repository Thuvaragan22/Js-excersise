            // PART 1

// 1. Access First and Last Elements
const numbers1 = [1, 2, 36, 7];
const first = numbers1[0];
const last = numbers1[numbers1.length - 1];
console.log("First:", first);
console.log("Last:", last);


// 2. Add Elements
const numbers2 = [1, 2, 36, 7];
numbers2.push(10);   // add at end
numbers2.unshift(0); // add at beginning
console.log(numbers2); // [0, 1, 2, 36, 7, 10]

// 3. Remove Elements
const numbers3 = [1, 2, 36, 7];
numbers3.shift(); // remove first
numbers3.pop();   // remove last
console.log(numbers3); // [2, 36]

// 4. Loop Through Array
const numbers4 = [1, 2, 36, 7];
for (let i = 0; i < numbers4.length; i++) {
  console.log(numbers4[i]);
}

// 5. Use forEach()
const numbers5 = [1, 2, 36, 7];
numbers5.forEach(num => console.log(num));

// 6. Find Maximum and Minimum
const numbers6 = [1, 2, 36, 7];
const max = Math.max(...numbers6);
const min = Math.min(...numbers6);
console.log("Max:", max);
console.log("Min:", min);

// 7. Check for Element
const numbers7 = [1, 2, 36, 7];
console.log(numbers7.includes(36)); // true

// 8. Sum of Elements
const numbers8 = [1, 2, 36, 7];
const sum = numbers8.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);

// 9. Sort Array
const numbers9 = [1, 2, 36, 7];
const sorted = [...numbers9].sort((a, b) => a - b);
console.log(sorted); // [1, 2, 7, 36]

// 10. Reverse Array
const numbers10 = [1, 2, 36, 7];
const reversed = [...numbers10].reverse();
console.log(reversed); // [7, 36, 2, 1]

// 11. Filter Numbers
const numbers11 = [1, 2, 36, 7];
const filtered = numbers11.filter(num => num > 5);
console.log(filtered); // [36, 7]


            // PART 


// 1. Create & Access Arrays
// Sample Array:
const arr = [10, 15, 20, 25, 30];
// Access first and last element
console.log(arr[0]);        // 10
console.log(arr[arr.length - 1]);   // 30


// 2. Filter the array to return even numbers
const numbers = [10, 15, 20, 25, 30];
const even = numbers.filter(num => num % 2 === 0);
console.log(even);   // [10, 20, 30]


// 3. Find the student with grade "A"
const students = [
  { name: 'Alice', grade: 'B' },
  { name: 'Bob', grade: 'A' },
  { name: 'Charlie', grade: 'C' }
];
const topper = students.find(student => student.grade === 'A');
console.log(topper);    // { name: "Bob", grade: "A" }


// 4. Calculate the sum using reduce()
const nums = [10, 15, 20, 25, 30];
const total = nums.reduce((sum, value) => sum + value, 0);
console.log(total);   // 100


// 5. Merge two arrays using spread operator
const a = [1,2,3];
const b = [4,5,6];
const merged = [...a, ...b];
console.log(merged);   // [1,2,3,4,5,6]


// 6. Extract first two elements using destructuring
const array = [100, 200, 300, 400];
const [firsT, second] = array;
console.log(firsT);   // 100
console.log(second);  // 200


// 7. Flatten a nested array using flat()
const nested = [[1,2], [3,4], [5,6]];
const flatArray = nested.flat();
console.log(flatArray);   // [1,2,3,4,5,6]


// 8. Rest Parameter — average(...scores)
function average(...scores) {
  const total = scores.reduce((sum, val) => sum + val, 0);
  return total / scores.length;
}
console.log(average(10, 20, 30));   // 20


// 9. Check if number 25 exists (includes)
const arr2 = [10, 15, 20, 25, 30];
console.log(arr2.includes(25));   // true


// 10. Convert string to array using Array.from()
const word = 'HELLO';
const letters = Array.from(word);
console.log(letters);   // ["H","E","L","L","O"]


// 11. Access last element using at(-1)
const arr3 = [5, 10, 15, 20, 25];
console.log(arr3.at(-1));   // 25