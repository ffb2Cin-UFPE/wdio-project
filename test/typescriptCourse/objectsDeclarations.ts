// Função tradicional com objeto como parâmetro
// - Define uma função clássica que recebe um objeto com propriedades 'first' e 'last'
// - Não retorna nada (void), apenas imprime o nome no console
function printName(person: { first: string; last: string }): void {
  console.log(`${person.first}, ${person.last}`);
}

// Arrow Function atribuída a uma constante
// - Versão moderna e mais curta da função acima
// - Retorna uma string com o nome formatado
const printFullName = (person: { first: string; last: string }): string => {
  return `Name: ${person.first} ${person.last}`;
};

// Chamada das funções acima
// - Testa o funcionamento de ambas
printName({ first: "John", last: "Doe" });
console.log(printFullName({ first: "Jane", last: "Smith" }));

// Variável com tipo de objeto
// - Declara uma variável 'coordinate' que deve ser um objeto com 'x' e 'y' numéricos
let coordinateAixis: { x: number; y: number } = { x: 34, y: 2 };
console.log("Coordenada fixa:", coordinateAixis);

// Função que retorna um objeto
// - Retorna um novo objeto com coordenadas aleatórias usando Math.random()
function randomCoordinate(): { x: number; y: number } {
  return { x: Math.random(), y: Math.random() };
}

// Chamada da função que gera coordenadas aleatórias
const newCoord = randomCoordinate();
console.log("Coordenada aleatória:", newCoord);