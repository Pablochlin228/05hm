//1

let userName = prompt("Enter your name: ");
alert("Hello, " + userName);
//2

let userYearOfBirth = parseInt(prompt("Enter your year of bitrh: "));
const currentlyYear = 2025;
let userAge = currentlyYear - userYearOfBirth;
alert("Your age is: " + userAge);
//3

let sideOfTheSquare = parseFloat(prompt("Enter the side of the square: "));
let perimetr = sideOfTheSquare * 4;
alert("Perimetr of the the square: " + perimetr);
//4

let radius = parseFloat(prompt("Enter radius of the surrounding area: "));
const pi = 3.14;
let S = radius * radius * pi;
alert("Your S of the surrounding area: " + S);
//5

let distance = parseFloat(prompt("Enter the distance in km between the cities: "));
let hour = parseFloat(prompt("Enter the hour: "));
let speed = distance / hour;
alert("Your best speed: " + speed);
//6

let dollar = parseFloat(prompt("Enter your sum in dolars: "));
const evro = 1.17;
let result = dollar / evro;
alert("Your sum in evro: " + result);
//7

let sizeFlashDriveGB = parseFloat(prompt("Enter your size in GB: "));
let sizeFlashDriveMB = sizeFlashDriveGB * 1024;
let fileCount = sizeFlashDriveMB / 820;
alert("Your result: " + fileCount);


