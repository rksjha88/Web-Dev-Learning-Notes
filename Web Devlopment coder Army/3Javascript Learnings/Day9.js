// Function
// A function is a block of code designed to perform a particular task.
// first way to write function
// function greeting(){
//     console.log("hello");
// }
// greeting(); //hello
// console.log(greeting); //[Function: greeting]
// console.log(greeting()); //hello undefined . reason of undefined is that the function does not return anything

// function greeting(){
//     console.log("Hello World");
//     return 18;   
// }
// console.log(greeting()); // Hello World 18


// Function with parameters

// function addNumber(num1, num2){
//     const sum = num1 + num2;
//     console.log(sum);
// }
// addNumber(3, 4); // 7
// addNumber(10, 20); // 30

// handling 3rd parameter
// function addNumber(num1=0, num2=0, num3=0, num4=0){
//     const sum = num1 + num2 + num3 + num4;
//     console.log(sum);
// }
// addNumber(3, 4); // 7
// addNumber(10, 20, 30);  // 60
// addNumber(1, 2, 3, 4);  // 10

// but some one came and said i need more parameters how to handle that
//Introduction to Rest Parameters(operator)
// function addNumber(...num){
//     let sum = 0;
//     for(let n of num){
//         sum += n;
//     }
//     console.log(sum);
// }
// addNumber(3, 4); // 7
// addNumber(10, 20, 30);  // 60
// addNumber(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);  // 55


// const arr = [10,20,30,40,50];
// const arr2 = [30, 70, 90, 10];
// const [first, second, ...num] = arr;
// console.log(first, second); //10 20 b'coz of destructuring
// console.log(num); //[ 30, 40, 50 ] it's reason is rest operator

// const arr1 = [10,20,30,40,50];
// const arr2 = [30, 70, 90, 10];
// const mergedArray = [...arr1, ...arr2];
// console.log(mergedArray); // [ 10, 20, 30, 40, 50, 30, 70, 90, 10 ] it's reason is spread operator

// what is difference between rest and spread operator
// Rest operator is used in function parameter to accept multiple arguments as an array
// Spread operator is used to spread elements of an array or object into another array or object

// Second way to write function
// Function in variable
// const addNumber = function(num1, num2){
//     return num1 + num2;
// }
// console.log(addNumber(5,10)); // 15

// Difference between first way and second way
// In first way function is hoisted means you can call function before its declaration
// In second way function is not hoisted means you cannot call function before its declaration
//Example
// console.log(subtractNumber(10,5)); // Error: Cannot access 'subtractNumber' before initialization
// const subtractNumber = function(num1, num2){
//     return num1 - num2;
// }
// console.log(subtractNumber(10,5)); // 5
// Example for first way
// console.log(multiplyNumber(5,2)); // 10
// function multiplyNumber(num1, num2){
//     return num1 * num2;
// }
// In first way function declaration is used
// In second way function expression is used

// Third way to write function
// Arrow function
// const divideNumber = (num1, num2) => {
//     return num1 / num2;
// }
// console.log(divideNumber(10,2)); // 5
// we also write in this way
// const divideNumber2 = (num1, num2) => num1 / num2;
// console.log(divideNumber2(20,4)); // 5
// In arrow function if there is only one parameter then we can omit the parenthesis
// const squareNumber = num => num * num;
// console.log(squareNumber(5)); // 25
// In arrow function if there is no parameter then we have to use empty parenthesis
// const greet = () => console.log("Hello!");
// greet(); // Hello!      

// Summary

// There are three ways to write a function in JavaScript
// 1. Function Declaration
// 2. Function Expression
// 3. Arrow Function    

// const greeting = () => {
//     let obj ={
//         name: "Rohit",
//         age: 20
//     }
//     return obj;
// }
// console.log(greeting()); // { name: 'Rohit', age: 20 }

// const greeting2 = () => {
//     return{
//         name: "Rohit",
//         age: 20
//     }
// }
// console.log(greeting2()); // { name: 'Rohit', age: 20 }

// const greeting3 = () => ({ name: "Rohit", age: 20 });
// console.log(greeting3()); // { name: 'Rohit', age: 20 }


// Practice Problems
// 1. Write a function to calculate the factorial of a number
// const factorial = (num) => {        
//     if(num === 0 || num === 1) return 1;
//     let fact = 1;

//     for(let i = 2; i <= num; i++){
//         fact *= i;
//     }       
//     return fact;
// }
// console.log(factorial(5)); // 120

// 2. Write a function to check if a number is prime
// const isPrime = (num) => {
//     if(num <= 1) return false;

//     for(let i = 2; i <= Math.sqrt(num); i++){
//         if(num % i === 0) return false;
//     }

//     return true;
// }

// console.log(isPrime(11)); // true
// console.log(isPrime(15)); // false  

// 3. Write a function to find the maximum number in an array
// const findMax = (arr) => {
//     let max = arr[0];

//     for(let i = 1; i < arr.length; i++){
//         if(arr[i] > max){
//             max = arr[i];
//         }
//     }

//     return max;
// }
// console.log(findMax([3, 5, 7, 2, 8])); // 8

// 4. Write a function to reverse a string
// const reverseString = (str) => {
//     let reversed = "";
//     for(let i = str.length - 1; i >= 0; i--){
//         reversed += str[i];
//     }
//     return reversed;
// }
// console.log(reverseString("hello")); // "olleh"

// 5. Write a function to convert Celsius to Fahrenheit
// const celsiusToFahrenheit = (celsius) => {
//     return (celsius * 9/5) + 32;
// }
// console.log(celsiusToFahrenheit(0)); // 32
// console.log(celsiusToFahrenheit(100)); // 212   

// End of Practice Problems

// IIfE - Immediately Invoked Function Expression
// It is use for executing function as soon as it is defined in real life it is use for data privacy but how ? we will see in later modules but now we take a over view of it so it is function which is defined and called at the same time when we define function it create a scope and variable defined inside that function cannot be accessed from outside that function so it provide data privacy
//we 
// (function greeting(){
//     console.log("hello");
// })(); // hello

// Arrow function IIfE
// (() => {
//     console.log("Hello");
// })(); // Hello 

// Callback Function
// A callback function is a function passed into another function as an argument, which is then invoked inside the outer function to complete some kind of routine or action.
// Example of callback function

// function greet(){
//     console.log("Hello ji, kaise ho");
// }
// function meet (callback){
//     console.log("I am going to meet someone");
//     callback();
// }

// meet(greet);
// Output:
// I am going to meet someone
// Hello ji, kaise ho

// // Example 2 for multiple callback functions
// function greet(){
//     console.log("Hello ji, kaise ho");
// }
// function dance(){
//     console.log("I am dancing");
// }
// function meet (callback){
//     console.log("I am going to meet someone");
    // dance(); // if we call dance here it will execute dance function every time when meet function is called but if we want to execute dance function sometimes when meet function is called then we can pass dance function as callback function (that's it is the hardcoded way)
//     callback();
//     console.log("I have finished meeting");
// }
// meet(greet);
// meet(dance);
// Output:
// I am going to meet someone
// Hello ji, kaise ho
// I have finished meeting
// I am going to meet someone
// I am dancing
// I have finished meeting

//Real life example of callback function
// function ZomatoOrderPlaced(){
//     console.log("We have started preparaing your food");
// }
// function payment(amount){
//     console.log(`${amount} payment has intialized`);
//     console.log("payment is received");
//     ZomatoOrderPlaced();
// }
// Simulating user placing order and making payment of 500rs
// payment(500);
// Output:
// 500 payment has intialized
// payment is received
// We have started preparaing your food 
// this is hardcoded way now we will do it by callback function in the below example

function ZomatoOrderPlaced(){
    console.log("We have started preparaing your food");
}   
function BlinkitOrderPlaced(){
    console.log("We have started packing your order");

}
function payment(amount, callback){
    console.log(`${amount} payment has intialized`);
    console.log("payment is received");
    callback()
}

// Simulating user placing order and making payment of 500rs
payment(500, ZomatoOrderPlaced);    
// Simulating user placing order and making payment of 300rs
payment(300, BlinkitOrderPlaced); 
// Output:      
// 500 payment has intialized
// payment is received
// We have started preparaing your food
// 300 payment has intialized
// payment is received
// We have started packing your order