// **********************************************
// ******************* PART 1 *******************
// **********************************************
// Create an empty array of numbers called "ages":

const ages: number[]=[];

// **********************************************
// ******************* PART 2 *******************
// **********************************************
// Create an array variable called gameBoard that starts as an empty array.
// It should be typed to hold a 2 dimensional array of strings

const gameBoard:string [][] = [[ ],["A","B","C"]]

// **********************************************
// ******************* PART 3 *******************
// **********************************************
// Create a Product type that contains a name and a price.
// An example product could be:
// {name: "coffee mug", price: 11.50}

type Product = {
    name: string 
    price: number
}
const Product ={
    name:"Coffee",
    price: 11.50
}

// **********************************************
// ******************* PART 4 *******************
// **********************************************
// Write a function called getTotal that accepts an array of Product types
// It should return the sum of all the products' prices

const arrayOfProducts:Product[]=[];
arrayOfProducts.push({name:"Coffee", price: 12.50});
arrayOfProducts.push({name:"Juice", price: 11.50});
arrayOfProducts.push({name:"Soda", price: 11.50});

function getTotal(array: Product[]):string[]{
    return array.map
}
console.log(getTotal(arrayOfProducts[0]))
//test

