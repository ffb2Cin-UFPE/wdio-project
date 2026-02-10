// Type '[number]' is not assignable to type '[]'. Source has 1 element(s) but target allows only 0
/* const activeArrays: [] = [1]; */


// String array
const activeUsers: string[] = [];{
activeUsers.push("Tony", " ");
}
console.log(activeUsers)

// Array of numbers
const ageList: number[] = [45, 56, 13];
ageList[0] = 99;

// Alternate Syntax:
// const bools: Array<boolean> = []
const bools: boolean[] = [];

type Point = {
  x: number;
  y: number;
};

const coords: Point[] = [];
coords.push({ x: 23, y: 8 });

// Multi-dimensional string array
const board: string[][] = [
  ["X", "O", "X"],
  ["X", "O", "X"],
  ["X", "O", "X"],
];


type Axys = {
  x: number;
  y: number;
}


const AxysCordinates: Axys []=[]
AxysCordinates.push({x:10 , y:10});
console.log(AxysCordinates[0]);
console.log(AxysCordinates.length); 