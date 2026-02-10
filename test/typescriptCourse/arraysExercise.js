// **********************************************
// ******************* PART 1 *******************
// **********************************************
// Create an empty array of numbers called "ages":
var ages = [];
// **********************************************
// ******************* PART 2 *******************
// **********************************************
// Create an array variable called gameBoard that starts as an empty array.
// It should be typed to hold a 2 dimensional array of strings
var gameBoard = [[], ["A", "B", "C"]];
var Product = {
    name: "Coffee",
    price: 11.50
};
// **********************************************
// ******************* PART 4 *******************
// **********************************************
// Write a function called getTotal that accepts an array of Product types
// It should return the sum of all the products' prices
var arrayOfProducts = [];
arrayOfProducts.push({ name: "Coffee", price: 12.50 });
arrayOfProducts.push({ name: "Juice", price: 11.50 });
arrayOfProducts.push({ name: "Soda", price: 11.50 });
function getTotal(array) {
    return array.price;
}
console.log(getTotal(arrayOfProducts[0]));
