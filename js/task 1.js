let userInput = prompt("Введите ваше имя:");

let userAge = prompt("Введите ваш возраст:");

let convertedNumber = Number(userAge);
if (isNaN(convertedNumber)) {
console.log("Не число");
} else {
console.log(`Привет, ${userInput}! Тебе ${userAge} лет`);
}