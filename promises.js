//A Promise is an object in JavaScript that handles asynchronous operations.

const myPromise = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve("Login Successful");
    } else {
        reject("Login Failed");
    }

});

console.log(myPromise);



function getUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            resolve({
                id: 1,
                name: "Rahul",
                city: "Delhi"
            });

        }, 1000);

    });

}
console.log("API Calling...");

getUserData().then((user) => {
    console.log(user);
});


// Async and Await
// async and await provide a cleaner way to work with Promises.
//Instead of chaining multiple .then() methods, we can write code that looks sequential.

function getUserData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 1,
                name: "Rahul"
            });

        }, 2000);
    });
}

async function fetchUser() {
    console.log("Loading...");
    const user = await getUserData();
    console.log(user);
}

fetchUser();


// used try-catch
function loginUser() {
    return new Promise((resolve, reject) => {
        const success = false;

        if (success) {
            resolve("Login Successful");
        } else {
            reject("Invalid Username or Password");
        }

    });

}

async function login() {
    try {
        const response = await loginUser();
        console.log(response);

    } catch (error) {

        console.log("Error:", error);

    } finally {

        console.log("Login Process Completed");

    }

}
login();


// Real-world React Native API Example
// Let's fetch users from an API using fetch().


async function getUsers() {
    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("API Failed");
        }

        const users = await response.json();

        console.log(users);

    } catch (error) {

        console.log("Error:", error.message);

    }
}

getUsers();

// Promise.all()
// When you need to call multiple APIs simultaneously, use Promise.all().

const api1 = fetch("https://jsonplaceholder.typicode.com/users");
const api2 = fetch("https://jsonplaceholder.typicode.com/posts");

async function getData() {

    try {

        const [usersResponse, postsResponse] = await Promise.all([
            api1,
            api2
        ]);

        const users = await usersResponse.json();
        const posts = await postsResponse.json();

        console.log("Users:", users);
        console.log("Posts:", posts);

    } catch (error) {

        console.log(error);

    }

}

getData();