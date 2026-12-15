//Both interface and type define the structure of data.

interface UserData {
    id: number;
    name: string;
    email: string;
}
const user: UserData = {
    id: 1,
    name: "Sikandar",
    email: "test@gmail.com",
};

console.log(user.name);

//type

type Product = {
    id: number;
    name: string;
    price: number;
};
const product: Product = {
    id: 1,
    name: "Mobile",
    price: 15000
};
console.log(product.name);