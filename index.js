const users = [
  { id: 1, name: "Rahul" },
  { id: 2, name: "Amit" },
  { id: 3, name: "John" }
];
// add city key in array 
users.forEach((item,index)=>{
console.log(item.id+" : "+index);
users[index].city="Delhi";
});
console.log(users);
for(let i=0; i<users.length;i++){
console.log(users[i].id+" :: "+i);
users[i].age=25;
}
console.log(users);

const names = users.map(user => user.name);
console.log(names);

const namesFlt = users.filter(user => user.id < 3).map(user => user.name);
console.log(namesFlt);

let a=5;
if(a==2){
console.log("Equal");
}else if(a>3){
  console.log("Largest of a");  
}else{
  console.log("Not Equal");  
}

const day = 2;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}

function add(a,b){
    return a+b;
}
console.log(add(2,5))

