// Declarando objetos 

//✅ 1️⃣ Criando um tipo (modelo) para o objeto
type Person = {
  name: string;        // nome é texto
  age: number;         // idade é número
  isMarried?: boolean; // "?" = propriedade opcional
};

// ✅ 2️⃣ Criando um objeto literal com base no tipo
const person: Person = {
  name: "Fábio",
  age: 30,
  isMarried: true
};

// ✅ 3️⃣ Criando objeto sem type (TypeScript deduz o tipo automaticamente)
const autoPerson = {
  name: "Luana",
  age: 28
};

// ✅ 4️⃣ Criando objeto a partir de uma função (factory function)
function createPerson(name: string, age: number): Person {
  return { name, age }; // retorna objeto do tipo Person
}

const avatar = createPerson("John", 25);

// ✅ 5️⃣ Criando objeto a partir de uma classe
class Car {
  brand: string;  // marca do carro
  year: number;   // ano do carro

  constructor(brand: string, year: number) {
    this.brand = brand; // "this" se refere à instância criada
    this.year = year;
  }
}

const myCar = new Car("Toyota", 2022); // "new" cria um novo objeto baseado na classe

// ✅ 6️⃣ Criando objeto com tipo direto (sem criar um type antes)
let product: { name: string; price: number };
product = { name: "Cadeira", price: 250 };

// ✅ 7️⃣ Acessando propriedades com ponto e colchetes
console.log(person.name);         // Acesso direto com ponto
console.log(person["age"]);       // Acesso usando colchetes
console.log(myCar.brand);         // Exemplo com classe

// ✅ 8️⃣ Exibindo todos os objetos no console
console.log("Person:", person);
console.log("AutoPerson:", autoPerson);
console.log("User:", user);
console.log("Car:", myCar);
console.log("Product:", product);

// ✅ 9️⃣ Usando propriedades para compor textos e fazer cálculos

// 🧠 Exemplo 1: concatenando strings
const fullNameMessage = `Olá, meu nome é ${person.name} e tenho ${person.age} anos.`;
console.log(fullNameMessage);

// 🧮 Exemplo 2: realizando cálculos com propriedades numéricas
const nextYearAge = person.age + 1;
console.log(`Ano que vem, ${person.name} terá ${nextYearAge} anos.`);

// 💰 Exemplo 3: cálculo com propriedades numéricas de outro objeto
const discount = 50;
const finalPrice = product.price - discount;
console.log(`Produto: ${product.name}, preço final com desconto: R$${finalPrice}`);

// 🚗 Exemplo 4: concatenando dados de uma classe
const carInfo = `Meu carro é um ${myCar.brand}, ano ${myCar.year}.`;
console.log(carInfo);

// =============================================================================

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