// 1. Object Creation 
const student = {
     name:"Farhan",
     age:22,
     course:"Java"
}; 

console.log('//////////////////////////////////////////////////////////////////////');

// 2. Accessing objects
// a. dot notaion...
console.log(student.name);
// b. bracket notation...
console.log(student['age']);

console.log('//////////////////////////////////////////////////////////////////////');

// 3. Adding / Updating / deleting
student.name = 'Attar';
console.log(student.name); //Updating

student.address = 'Agra' //Adding
console.log(student); 

delete student.address; // Deleting
console.log(student); 

console.log('/////////////////////// ///////////////////////////////////////////////');

// 4. Nested Object

const user = {
     name : "Aman",
     address : {
          Country : "India",
          State : "Maharashtra",
          City : "Nashik"
     },
     PhoneNo : 7862455566
};
console.log(user.address.City);

console.log('/////////////////////// ///////////////////////////////////////////////');


// 4. This keyword in objects and functions 

const person = {
     name : "Ashwini",
     Welcome () {
          console.log(`Hello i am ${this.name}`);
          }
};
person.Welcome();


console.log('/////////////////////// ///////////////////////////////////////////////');

// 6. Loops in objects

const obj = {
     name : "farhan",
     age : 22,
     course : "FSD"
};
for (let key in obj){
     console.log(`${key} : ${obj[key]}`);
}