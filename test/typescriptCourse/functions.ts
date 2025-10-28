// Function parameter type annotations:
const doSomething = (person: string, age: number, isFunny: boolean) => {
}
//running the function const result= doSomething("Tu",99,true) 



// Return type annotation:
function greet(person: string = "stranger"): string {
  return `Hi there, ${person}!`;
}
console.log(greet("Joao"))


// This kind of declaration function square(num: number = 4): number will not works the number must be declarated right after the function on the console.log (square(3))
function square(num: number): number {
  return num * num;
}
// console 
console.log(square(3));

square(3);
greet("Tonya Harding");
doSomething("ChickenFace", 78, true);


// Arrow function:
const add = (x: number, y: number): number => {
  return x + y;
};
console.log(add(39,40))


// Contextual Type Clues
const colors = ["red", "orange", "yellow"];
colors.map((color) => {
  return color.toUpperCase()
});
console.log(colors);

// Void
function printTwice(msg: string): void {
  console.log(msg);
  console.log(msg);
}

// Never
//Void and Undefiend means return values , when we are talking about never (there isnt value to be returnerd)
function makeError(msg: string): never {
  throw new Error(msg);
}

function gameLoop(): never {
  while (true) {
    console.log("GAME LOOP RUNNING!");
  }
}

//Method to transform the returned value in string
function rando(num:number){
  if(Math.random()<0.5){
    return num.toString();
  }
  return num;

}
