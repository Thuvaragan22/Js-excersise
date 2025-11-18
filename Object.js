              // PART 1

// 1.How do you create an empty JavaScript object?
let person = {};
console.log(person);   


// 2. Create an Object with Properties and Methods
let boy = {
  name: "Thuva",
  age: 22,
  IntroduceYou: function() {
    console.log(`Hi, I am ${this.name} and I am ${this.age} years old.`);
  }
};
boy.IntroduceYou();


// 3. Create a Method that Greets Students
let man = {
  name: "thuva",
  age: 22,
  greetStudent: function(student) {
    console.log(`Hello ${student.name}, Welcome to the Uki Coding School!`);
  }
};
let student = { name: "Kapi" };
man.greetStudent(student);


// 4. Access Object Properties
let person1 = {
  name: "Thuva",
  age: 22
};
// Dot notation
console.log(person1.name);
// Bracket notation
console.log(person1["age"]);


// 5. Add a New Property
let person2 = {
  name: "Thuva",
  age: 22
};
person2.email = "thuva@example.com";
console.log(person2);


// 6. Remove a Property
let student1 = {
  name: "kapi",
  age: 20,
  email: "kapi@example.com"
};
delete student1.email;
console.log(student1);


// 7. Check Property Existence
let person3 = {
  name: "Ravi",
  age: 52
};
// Using 'in' operator
console.log("name" in person3);


// 8. Merge Two Objects
let student2 = { name: "Thuva", age: 22 };
let course = { courseName: "JavaScript", duration: "3 months" };
let studentCourse = { ...student2, ...course };  // Using Spread Operator

console.log(studentCourse);
let studentCourse2 = Object.assign({}, student2, course);  // Using Object.assign()
console.log(studentCourse2);


// 9.Check for a Specific Property
let person4 = {
  name: "Thuva",
  age: 22,
  // address: "Colombo"   // Uncomment to test "Address is there"
};
if ("address" in person4) {
  console.log("Address is there");
} else {
  console.log("Address not found");
}

// 10.Convert Object to JSON
let book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    year: 1988
};
let jsonString = JSON.stringify(book);
console.log(jsonString);


// 11. Array of Objects
let students = [
    { name: "Asha", age: 21, gpa: 3.7 },
    { name: "Ravi", age: 22, gpa: 3.9 },
    { name: "Maya", age: 20, gpa: 3.5 }
];
console.log(students[0]);       
console.log(students[1].name); 
console.log(students[2].gpa);



            // PART 2

// Question 1
let student01 = {
    name: "Asha",
    age: 21,
    gpa: 3.7
};
let { name, age } = student01;
console.log(name); 
console.log(age);  

// Question 2
function createStudent(name, age) {
    return { name, age };  
}
let s = createStudent("Ravi", 22);
console.log(s); 


//  Question 3
let student02 = { name: "Maya", age: 20, gpa: 3.5 };
let updatedStudent = { ...student02, gpa: 3.8 };
console.log(updatedStudent);


// Question 4
let student03 = { name: "Asha", age: 21 };
// Object → array
let entries = Object.entries(student03);
console.log(entries); 
// Array → object
let newStudent = Object.fromEntries(entries);
console.log(newStudent); 


// Question 5
let employee = {
    name: "Ravi",
    salary: 5000,
    calculateTax() {
        return this.salary * 0.1; 
    }
};
console.log(employee.calculateTax());


// Question 6
let person01 = {
    name: "Asha",
    contact: {
        email: "asha@example.com"
    }
};
console.log(person01.contact.phone); 


// Question 7
let userInfo = { name: "Ravi", age: 22 };
let contactInfo = { email: "ravi@example.com", phone: "9876543210" };

let merged = { ...userInfo, ...contactInfo };
console.log(merged);