function getName(): string {
    return "Sikandar";
}

function add(a: number, b: number): number {
    return a + b;
}

console.log(add(10, 20));


function isAdult(age: number): boolean {
    return age >= 18;
}

console.log(isAdult(25));

function showMessage(): void {
    console.log("Hello React Native");
}


interface User {
    id: number;
    name: string;
}

function getUser(): User {
    return {
        id: 1,
        name: "Sikandar"
    };
}

const user = getUser();

console.log(user.name);



