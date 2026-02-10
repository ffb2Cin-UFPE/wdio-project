// ✅ 1️⃣ Array de STRINGS
// string[] → significa "um array que só pode conter strings"
const arrayUsers: string[] = [];

// Adicionando valores com .push()
arrayUsers.push("Tony");
arrayUsers.push("Steve");
arrayUsers.push("Natasha");

// Exibindo o array completo
console.log("Array de nomes:", arrayUsers);

// Acessando valores individuais
console.log("Primeiro usuário:", arrayUsers[0]); // Índice começa no 0
console.log("Total de usuários:", arrayUsers.length); // .length mostra o tamanho do array



// ✅ 2️⃣ Array de OBJETOS
// Criamos um tipo (modelo) para os objetos dentro do array
type UserA = {
  name: string;
  age: number;
};

// Criando o array de objetos com o tipo definido
const userList: UserA[] = [];

// Adicionando objetos ao array com .push()
userList.push({ name: "Tony", age: 45 });
userList.push({ name: "Steve", age: 101 });
userList.push({ name: "Natasha", age: 35 });

// Exibindo o array completo
console.log("Array de usuários:", userList);

// Acessando propriedades dentro dos objetos
console.log("Primeiro nome:", userList[0].name);
console.log("Idade do segundo usuário:", userList[1].age);

// ✅ 3️⃣ Fazendo cálculos com base nos dados do array
const mediaIdades =
  userList.reduce((soma, user) => soma + user.age, 0) / userList.length;

console.log("Média de idades:", mediaIdades);

// ✅ 4️⃣ Criando mensagens compostas com os dados
userList.forEach((user) => {
  console.log(`Usuário ${user.name} tem ${user.age} anos.`);
});
