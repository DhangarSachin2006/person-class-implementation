// Define the Person class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // Method to display person's info
  displayInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}

// Create instances of Person
const person1 = new Person("Alice", 22);
const person2 = new Person("Bob", 25);

// Display their information
person1.displayInfo();
person2.displayInfo();
