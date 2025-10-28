// Objects as parameters:
function printNameA(person: { first: string; last: string }): void {
  console.log(`${person.first} ${person.last}`);
}

printNameA({ first: "Thomas", last: "Jenkins" });

const singer = { first: "Mick", last: "Jagger", age: 473, isAlive: true };
printNameA(singer);



//------------
// Alias function a way to nominate a type to allows that it be used many times on conde
// type named as Point
type Point = {
  x: number;
  y: number;
};

// Using the Point type here instead of { x: number; y: number }
//After
let coordinate: Point = { x: 34, y: 2 }; // BEFORE let coordinate: { x: number; y: number } = { x: 34, y: 2 };
//-------------------------------------
//After
function randomCoordinateA(): Point { // BEFORE Using the Point type here instead of function randomCoordinate(): { x: number; y: number }
  return { x: Math.random(), y: Math.random() };
}


//-------------------------------------

// function doublePoint(point: { x: number; y: number }): {
//   x: number;
//   y: number;
// } {
//   return { x: point.x * 2, y: point.y * 2 };
// }

//After
function doublePoint(point: Point): Point {
  return { x: point.x * 2, y: point.y * 2 };
}


//Nested object means OBJECTs inside other ones, in other words a object propert has another object as a value
const describePerson = (person: {
  name: string;
  age: number;
  parentNames: { // outro objeto dentro do primeiro
    mom: string;
    dad: string;
  };
}) => {

  describePerson({
  name: "Fábio",
  age: 30,
  parentNames: {
    mom: "Rita",
    dad: "Jeová"
  }
});
  console.log(`Nome: ${person.name}`);
  console.log(`Idade: ${person.age}`);
  console.log(`Mãe: ${person.parentNames.mom}`);
  console.log(`Pai: ${person.parentNames.dad}`);
};


//====================================
type Song = {
  title: string;
  artist: string;
  numStreams: number;
  credits: { producer: string; writer: string };
};

function calculatePayout(song: Song): number {
  return song.numStreams * 0.0033;
}

function printSong(song: Song): void {
  console.log(`${song.title} - ${song.artist}`);
}

const mySong: Song = {
  title: "Unchained Melody",
  artist: "Righteous Brothers",
  numStreams: 12873321,
  credits: {
    producer: "Phil Spector",
    writer: "Alex North",
  },
};

const earnings = calculatePayout(mySong);
console.log(earnings);
printSong(mySong);

type Pointb = {
  x: number;
  y: number;
  z?: number;
};

const myPoint: Point = { x: 1, y: 3 };

type User = {
  readonly id: number;
  username: string;
};

const user: User = {
  id: 12837,
  username: "catgurl",
};

console.log(user.id, user.username="HASAS");
user.id;

// --------------------
// Type means that we are creating a new Alias type 
type Circle = {
  radius: number;
};
// Type means that we are creating a new Alias type 
type Colorful = {
  color: string;
};
// Concatenating both properties 
type ColorfulCircle = Circle & Colorful;

// Right after to create a new constant that will receive the concatenate properties check the necesary infos 
// Type '{}' is not assignable to type 'ColorfulCircle'. Property 'radius' is missing in type '{}' but required in type 'Circle'.
const colorfulCircleCheck: ColorfulCircle ={
radius: 4,
color: "Yellow"
}


type Cat = {
  numLives: number;
};
type Dog = {
  breed: string;
};

type CatDog = Cat &
  Dog & {
    age: number;
  };

const christy: CatDog = {
  numLives: 7,
  breed: "Husky",
  age: 9,
};

