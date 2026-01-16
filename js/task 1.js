/* Задача: создайте переменные для имени, фамилии и возраста пользователя. Напишите программу, которая выводит фразу в формате:
"Привет, [Имя Фамилия]! Тебе [возраст] лет." */

let userInput = prompt("Введите ваше имя:");

let userAge = prompt("Введите ваш возраст:");

let convertedNumber = Number(userAge);
if (isNaN(convertedNumber)) {
console.log("Не число");
} else {
console.log(`Привет, ${userInput}! Тебе ${userAge} лет`);
}