"use strict";
// Write the Movie type alias to make the following two variables properly typed
Object.defineProperty(exports, "__esModule", { value: true });
// Make sure that "originalTitle" is optional and "title" is readonly
var dune = {
    title: "Dune",
    originalTitle: "Dune Part One",
    director: "Denis Villeneuve",
    releaseYear: 2021,
    boxOffice: {
        budget: 165000000,
        grossUS: 108327830,
        grossWorldwide: 400671789,
    },
};
var cats = {
    title: "Cats",
    director: "Tom Hooper",
    releaseYear: 2019,
    boxOffice: {
        budget: 95000000,
        grossUS: 27166770,
        grossWorldwide: 73833348,
    },
};
// Write a function called getProfit that accepts a single Movie object
// It should return the movie's worldwide gross minus its budget
//--------------------------------------------------
function getMovieInfo(movie) {
    return movie.title, movie.director, movie.releaseYear;
}
console.log(getMovieInfo(dune));
console.log(getMovieInfo(cats));
function getProfit(movie) {
    return movie.boxOffice.grossWorldwide - movie.boxOffice.budget;
}
console.log(getProfit(dune));
console.log(getProfit(cats));
/* function getProfit({ boxOffice: { grossWorldwide, budget }}:Movie){
return grossWorldwide - budget;
}

function getMovieInfo({title ,director, releaseYear}:Movie):string{
return console.log(getMovieInfo(${title,director,releaseYear}));
}
console.log(`The filme title ${title} , was directed by ${director} and released at ${releaseYear}`) */
// For example...
// getProfit(cats) => -21166652
/* function getProfit({ boxOffice: { grossWorldwide, budget } }: Movie): number {
  return grossWorldwide - budget;
}

console.log(getProfit(dune));
console.log(getProfit(cats)); */ 
