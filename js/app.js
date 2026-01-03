const friends = ["Mango", "Poly", "Kiwi", "Ajax"];

let string = "";

for (const arrayElement of friends) {
  string = string + arrayElement + " ";
}
console.log(string);

let arrayOfString = string.split(" ");
console.log(string);

const cards = [
  "Карточка-1",
  "Карточка-2",
  "Карточка-3",
  "Карточка-4",
  "Карточка-5",
];

console.log(cards.indexOf("Карточка-3"));
const cardToRemove = cards.splice(2, 1);
console.log(cards);

const cardToInsert = cards.splice(4, 0, "Карточка-6");
console.log(cards);

const cardToUpdate = cards.splice(3, 1, "Карточка-4");
console.log(cards);
