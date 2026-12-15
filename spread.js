// Spread Operator with Arrays
// It copies or expands array elements.

const numbers1 = [10, 20, 30];

const numbers2 = [...numbers1, 40, 50];

console.log(numbers2);


//copy array

const fruits = ["Apple", "Banana", "Mango"];

const newFruits = [...fruits];

newFruits.push("Orange");

console.log(fruits);
console.log(newFruits);


// merge two array

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const result = [...arr1, ...arr2];

console.log(result);

//saperate operator for objects

const user = {
    name: "Rahul",
    age: 25
};

const updatedUser = {
    ...user,
    city: "Delhi"
};

console.log(updatedUser);

const user2 = {
    id: 1,
    nam: "Rahul",
    age: 25,
    city: "Delhi"
};
const { nam, ...otherDetails } = user2;

console.log(nam);
console.log(otherDetails);

//Rest Operator with Functions
//Rest collects multiple arguments into an array.

function add(...numbers) {
    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }
    console.log(sum);
}

add(10, 20, 30);
add(10, 20, 30, 40, 50);