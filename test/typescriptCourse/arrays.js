// Type '[number]' is not assignable to type '[]'. Source has 1 element(s) but target allows only 0
/* const activeArrays: [] = [1]; */
// String array
var activeUsers = [];
{
    activeUsers.push("Tony", " ");
}
console.log(activeUsers);
// Array of numbers
var ageList = [45, 56, 13];
ageList[0] = 99;
// Alternate Syntax:
// const bools: Array<boolean> = []
var bools = [];
var coords = [];
coords.push({ x: 23, y: 8 });
// Multi-dimensional string array
var board = [
    ["X", "O", "X"],
    ["X", "O", "X"],
    ["X", "O", "X"],
];
var AxysCordinates = [];
AxysCordinates.push({ x: 10, y: 10 });
console.log(AxysCordinates[0]);
console.log(AxysCordinates.length);
