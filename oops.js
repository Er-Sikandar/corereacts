console.log("------class & Objects---------")

class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  showDetails() {
    console.log(this.name + " " + this.age);
  }
}

const user1 = new User("Rahul", 25);
const user2 = new User("Amit", 28);

user1.showDetails();
user2.showDetails();

console.log("------Inheritance---------")
// Inheritance allows one class to acquire the properties and methods of another class.
class Animal {
  eat() {
    console.log("Animal is eating");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Dog is barking");
  }
}

class Cat extends Animal {
  meows() {
    console.log("Cat meows");
  }
}

const dog = new Dog();
dog.bark()
dog.eat()

const cat = new Cat();
cat.meows()

console.log("------Polymorphism---------")

class Anim {
  sound() {
    console.log("Anim makes sound");
  }
}
class D extends Anim {
  sound() {
    console.log("D barks");
  }
}

class C extends Anim {
  sound() {
    console.log("C meows");
  }
}
const anims = [new D(), new C(), new Anim()];
anims.forEach(animal => {
  animal.sound();
});


console.log("------Abstraction---------")
// Abstraction means hiding implementation details and exposing only necessary functionality.
class Payment {
  pay(amount) {
    throw new Error("pay() must be implemented");
  }
}

class GooglePay extends Payment {
  pay(amount) {
    console.log("Paid using Google Pay: " + amount);
  }
}

class PhonePe extends Payment {
  pay(amount) {
    console.log("Paid using PhonePe: " + amount);
  }
}

const gpay = new GooglePay();
gpay.pay(1000);
const pe = new PhonePe();
pe.pay(900);