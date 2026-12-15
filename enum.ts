//Enums define a collection of named constants.

// enum Direction {
//     UP,
//     DOWN,
//     LEFT,
//     RIGHT
// }

// let direction: Direction = Direction.UP;

// console.log(0); // 0


// enum ApiStatus {
//     LOADING = "LOADING",
//     SUCCESS = "SUCCESS",
//     ERROR = "ERROR"
// }

// let st: ApiStatus = ApiStatus.LOADING;

// console.log(st);  
// for this other run cmd npx tsx enum.ts

const Direction = {
    UP: 0,
    DOWN: 1,
    LEFT: 2,
    RIGHT: 3,
} as const;
type Direction = typeof Direction[keyof typeof Direction];

let direction: Direction = Direction.UP;
console.log(direction); // 0

const ApiStatus = {
    LOADING: "LOADING",
    SUCCESS: "SUCCESS",
    ERROR: "ERROR",
} as const;
type ApiStatus = typeof ApiStatus[keyof typeof ApiStatus];

let st: ApiStatus = ApiStatus.LOADING;
console.log(st); // LOADING
