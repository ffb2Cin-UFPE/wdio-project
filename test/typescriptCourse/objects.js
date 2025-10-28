// Objects as parameters:
function printNameA(person) {
    console.log("".concat(person.first, " ").concat(person.last));
}
printNameA({ first: "Thomas", last: "Jenkins" });
var singer = { first: "Mick", last: "Jagger", age: 473, isAlive: true };
printNameA(singer);
// Using the Point type here instead of { x: number; y: number }
//After
var coordinate = { x: 34, y: 2 }; // BEFORE let coordinate: { x: number; y: number } = { x: 34, y: 2 };
//-------------------------------------
//After
function randomCoordinateA() {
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
function doublePoint(point) {
    return { x: point.x * 2, y: point.y * 2 };
}
//Nested object means OBJECTs inside other ones, in other words a object propert has another object as a value
var describePerson = function (person) {
    describePerson({
        name: "Fábio",
        age: 30,
        parentNames: {
            mom: "Rita",
            dad: "Jeová"
        }
    });
    console.log("Nome: ".concat(person.name));
    console.log("Idade: ".concat(person.age));
    console.log("M\u00E3e: ".concat(person.parentNames.mom));
    console.log("Pai: ".concat(person.parentNames.dad));
};



function calculatePayout(song) {
    return song.numStreams * 0.0033;
}
function printSong(song) {
    console.log("".concat(song.title, " - ").concat(song.artist));
}
var mySong = {
    title: "Unchained Melody",
    artist: "Righteous Brothers",
    numStreams: 12873321,
    credits: {
        producer: "Phil Spector",
        writer: "Alex North",
    },
};
var earnings = calculatePayout(mySong);
console.log(earnings);
printSong(mySong);
var myPoint = { x: 1, y: 3 };
var user = {
    id: 12837,
    username: "catgurl",
};
    id: 1234,
console.log(user.id);
user.id;
var happyFace = {
    radius: 4,
    color: "yellow",
};
var christy = {
    numLives: 7,
    breed: "Husky",
    age: 9,
};


