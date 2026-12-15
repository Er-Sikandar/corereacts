function printValue(value: string | number) {
    console.log(value);
}

printValue("Hello");
printValue(100);


function printData<T>(data: T): T {
    return data;
}

console.log(printData<string>("Hello"));
console.log(printData<number>(100));
console.log(printData<boolean>(true));

//same with class, its better than fun.
class Box<T> {
    value: T;

    constructor(value: T) {
        this.value = value;
    }
}

const numberBox = new Box<number>(100);
const stringBox = new Box<string>("Hello");

console.log(numberBox.value);
console.log(stringBox.value);


//Generic API response
interface ApiResponse<T> {
    status: boolean;
    message: string;
    data: T;
}

interface User {
    id: number;
    name: string;
}
const response: ApiResponse<User[]> = {
    status: true,
    message: "Success",
    data: [
        { id: 1,  name: "Sikandar" },
        {  id: 2,  name: "Raj" }
    ]
};

response.data.forEach(user => console.log(user.name));