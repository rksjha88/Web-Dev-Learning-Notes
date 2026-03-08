// Closure , high Order function, and scope
// We have 3 Scope.
// Global scope -> Accessible to every one
// Functional scope -> accessible only to that function.
// Block scope -> Accessible to only that Block

// var global and functional scope ko respect karta hai but block scope ko respect nahi karta hai.
// let and const tino scope ka respect karte hai.


// 1st part
// a = 10;
// b = 20;
// console.log(a);
//NOte: a and b dono global scope k hai. isse koi bhi use kar sakta hai.

//Jaise ki

// if(true){
//     console.log(a);
//     let d = 40;
// }

// function greet(){
//     console.log(a);
//     let c = 30;
// }
// NOte c and d ko ham bahar use nahi kar sakte hai.


// 2nd part
// let global = 30;

// function greet(){
//     let global = 40;

//     function meet(){
//         let global = 10; // ye bhi challega.
//         console.log(global);
//     }
//     meet();
// }
// greet();


// 3rd part

// 1st step
// function createCounter(){
//     function increment(){
//         console.log("I am the function.")
//     }
//     increment();
// }
// createCounter();
// output: I am the function.

// 2nd step
// function createCounter(){
//     function increment(){
//         console.log("I am the function.")
//     }
//     return increment();
// }
// const count = createCounter();
// console.log(count);
// output: I am the function.
//         undefined            (b'coz increment function ne kuch return nahi kiya hai) NIche wale code mai isse karke dikhaya hai.

// function createCounter(){
//     function increment(){
//         console.log("I am the function.");
//         return 20;
//     }
//     return increment();
// }
// const count = createCounter();
// console.log(count);
//output : I am the function. 
//         20                (b'coz increment function ne 20 ko return kiya that's why 20 print hua hai.)              

// 3rd Step
// function createCounter1(){
//     function increment1(){
//         console.log("I am the function.")
//     }
//     return increment1;
// }
// const count1 = createCounter1();
// console.log(count1);     // output: [Function: increment1]
// count1();       //output: I am the function.

// 4th step
function createCounter(){

    let count = 0;
    function increment(){
        count++;
        return count
    }

    return increment;
}
const counter = createCounter();
// console.log(count); // it's giving error
// but
// console.log(counter()); //output: 1
// console.log(counter()); //output: 2
// console.log(counter()); //output: 3
// console.log(counter()); //output: 4
// how it is possible yeh toh count variable ko access kar raha hai. Yeh ho raha b'coz of CLOSURE.
// CLOSURE: A function that remembers variable from its outer scope even after the the outer function has finished execution.

// 6th step
// Closure ka real life use case. Example k through samghenge.

// let balance = 500;

// 1st time aisse kar de toh 
// balance += "rohit";
// console.log(balance); //output: 500rohit

// 2nd time aisse kar de toh 
// balance -= 500;
// console.log(balance); //output: 0

// note: aisse na ho mean developer direct balance ko access na kar paya  iss liya hum closure ka use kar te hai. 

// abb ham iss k liya method banayenge
// 7th step
// trial bowl
// let user = {
//     balance: 500,
//     deposit : function(amount){
//         console.log(this.deposit); //output: [Function: deposit] yeha pe "this" user object ko point karta hai.
//     }
// }
// user.deposit();

// 1st way
// let user = {
//     balance : 500,
//     deposit : function(amount){
//         if (typeof amount === "number" && amount > 0){
//             this.balance += amount;
//             return this.balance;
//         }
//     },
//     withdraw : function(amount){
//         if(typeof amount === "number" && this.balance>amount){
//             this.balance -= amount;
//             return this.balance;
//         }
//     },
//     getBalance : function(){
//         return this.balance;
//     }
// }

// user.balance = "Rohit";
// console.log(user.getBalance()); //abhi bhi ham direct access kar sakte hai. but iss ka hame direct access nahi dena hai.

// 2nd way
// let balance = 500;
// let user = {
//     deposit : function(amount){
//         if (typeof amount === "number" && amount > 0){
//             this.balance += amount;
//             return this.balance;
//         }
//     },
//     without : function(amount){
//         if(typeof amount === "number" && balance>amount){
//             this.balance -= amount;
//             return this.balance;
//         }
//     },
//     getBalance : function(){
//         return this.balance;
//     }
// }
// abb toh yeh aur danger hogaya issko kabhi bhi koi bhi change kar dega.Because balance global variable hai.

// hame developer ko method(Function) ka acess dena hai 
// but directly balance ka access nahi dena hai.

// 3rd way
// function createBankAccount(){
//     let balance = 0;

//     const user = {
//         deposit : function(amount){
//             if(typeof amount === "number" && amount>0){
//                 balance += amount;
//                 return balance;
//             }
//         },
//         withdraw : function(amount){
//             if(typeof amount === "number" && balance>amount){
//                 balance -= amount;
//                 return balance;
//             }
//         },
//         getBalance : function(amount){
//             return balance;
//         }
//     }

//     return user;
// }

// alternative way of this
// function createBankAccount(){
//     let balance = 0;

//     return {
//         deposit : function(amount){
//             if(typeof amount === "number" && amount>0){
//                 balance += amount;
//                 return balance;
//             }
//         },
//         withdraw : function(amount){
//             if(typeof amount === "number" && balance>amount){
//                 balance -= amount;
//                 return balance;
//             }
//         },
//         getBalance : function(amount){
//             return balance;
//         }
//     }
// }

// const customer = createBankAccount();
// console.log(customer.deposit(200));
// console.log(customer.withdraw(23));

// abb hamare pas bahar se koi tarika nahi hai balance ko access karne ki.


// HIGHER ORDER FUNCTION
// 1st way of syntax
// function double(){
//     function internal(){
//         console.log("hello");
//     }
//     return internal;
// }

// const higherOrderFunction = double();
// higherOrderFunction();


// 2nd way of syntax
// function double(value){
//     return function internal(num){
//             return num*value;
//     }
// }

// const higherOrderFunction = double(20);
// console.log(higherOrderFunction(5));
// inn dono line ko ham aisse bhi likh sakte hai. means alternative.
// const higherOrderFunction = double(20)(5);
// console.log(higherOrderFunction);
