
// TODO: Create a global variable called globalCount
let globalCount = 0;
// TODO: Create a function that demonstrates local scope
function demo() {
  let localScope = "demonstration test";
  console.log("LocalScope Demo" , localScope);
  
}
// TODO: Create a function that tries to modify both variables
function modify() {
  globalCount= 3;
  try {
    localScope = "Demo"
    
  } catch (error) {
    console.error(error);
    console.log("Error caught in modify():",error.message);
    
  }

}
modify();
demo()
console.log(globalCount);



// TODO: Create a Student constructor function
class Student {
  constructor(name , last , age , eye) {
  this.name = name
  this.last = last
  this.age = age
  this.eye = eye
  }
}
// TODO: Create several student instances
let Person1 = new Student('john','jamerson',85, 'blue')
let Person2 = new Student('ethan','jamerson',8, 'red')
let Person3 = new Student('steve','jamerson',23, 'yellow')
console.log(Person1 , Person2);

// TODO: Create an object literal with nested properties
let student = {
  name: 'John',
  last:'Jamerson',
  age:85,
  eye:'Blue',
  address:{
    province:'Western Cape',
    city:'Cape Town',
    suburb:'Beacon Valley',
  }
}
console.log(student.address.suburb);
