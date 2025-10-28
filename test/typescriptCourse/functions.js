// Function parameter type annotations:
var doSomething = function (person, age, isFunny) {
};
//running the function const result= doSomething("Tu",99,true) 
// Return type annotation:
function greet(person) {
    if (person === void 0) { person = "stranger"; }
    return "Hi there, ".concat(person, "!");
}
console.log(greet("Joao"));
// This kind of declaration function square(num: number = 4): number will not works the number must be declarated right after the function on the console.log (square(3))
function square(num) {
    return num * num;
}
// console 
console.log(square(3));
square(3);
greet("Tonya Harding");
doSomething("ChickenFace", 78, true);
// Arrow function:
var add = function (x, y) {
    return x + y;
};
console.log(add(39, 40));
// Contextual Type Clues
var colors = ["red", "orange", "yellow"];
colors.map(function (color) {
    return color.toUpperCase();
});
console.log(colors.map);
// Void
function printTwice(msg) {
    console.log(msg);
    console.log(msg);
}
// Never
function makeError(msg) {
    throw new Error(msg);
}
function gameLoop() {
    while (true) {
        console.log("GAME LOOP RUNNING!");
    }
}
//Method to transform the returned value in string
function rando(num) {
    if (Math.random() < 0.5) {
        return num.toString();
    }
    return num;
}
