// this, call, apply, bind
// this: class object method
// strict mode vs non strict mode.

// In normal function with non strict mode "this" keyword will point to global object
// In normal function with strict mode "this" keyword will point to undefined.

// code1
//yeh pura code non strict mode mai hai issliye run ho raha hai.

// var a = 10;
// b = 20; //yeh aage jake "bug" ban jata hai.
// console.log(a,b);
//output:-
// 10 20

// function greet(name, name){ //yessa double parameter se hame bahut dikkat ho sakta hai aage.
//     console.log(name, name);
// }

// greet("Rohit", "Mohit");
//output:-
// 10 20
// Mohit Mohit  "jabki hame answer mai {Rohit Mohit} chaiye tha but yeha aissa ho raha hai b'coz javascript k variable mai baad mai dala gaya value hi uss variable ka final value hota hai. aur baad mai yahi jake bug banta hai."


// code2
// aab hum strict mode mai code karenge. 
//note: strict mode k pehele jadi kuch code likha hai toh wo "strict mode" ko cancel kar dega.
'use strict'
// aab ham upper wale code ko neecha copy paste karke run karenge toh error dega. 

// var a = 10;
// b = 20; //abb ye error dega."b is not defined"

// console.log(a,b);
// function greet(name, name){ 
//     console.log(name, name);
// }
// greet("Rohit", "Mohit");
//output:-
// ye aissa error dega=> SyntaxError: Duplicate parameter name not allowed in this context


// code3
// toh aab ham iiska sahi code likhenge.

// var a = 10;
// var b = 20;
// console.log(a, b);
//output:-
// 10 20

// function greet(name1, name2){
//     console.log(name1, name2);
// }
// greet("Rohit", "Mohit");
//output:-
// Rohit Mohit



// code4
// console.log(window); //yeh terminal (means node Js in Vs code) mai run karne per error throw karega, but browser k console pe chalega .
// issko yeha run karne k liya "window" ka alternative "global" hai.
// console.log(global)
//output:-
{/* <ref *1> Object [global] {
  global: [Circular *1],
  clearImmediate: [Function: clearImmediate],
  setImmediate: [Function: setImmediate] {
    Symbol(nodejs.util.promisify.custom): [Getter]
  },
  clearInterval: [Function: clearInterval],
  clearTimeout: [Function: clearTimeout],
  setInterval: [Function: setInterval],
  setTimeout: [Function: setTimeout] {
    Symbol(nodejs.util.promisify.custom): [Getter]
  },
  queueMicrotask: [Function: queueMicrotask],
  structuredClone: [Function: structuredClone],
  atob: [Function: atob],
  btoa: [Function: btoa],
  performance: [Getter/Setter],
  fetch: [Function: fetch],
  crypto: [Getter],
  navigator: [Getter]
} */}

//document.getElementById("first");//yeh bhi "window" ki tarah terminal mai run karne per error throw karega but browser k console pe chalega.

//Sikhh............
// global Object: In browser it  is called "window". in node js, it is called "global".
// "globalThis" points to global object of the enviroment. it is universal it's run on everywhere means browser and nodeJs dono jagah.




// code5
// Learning about "this" keyword.
// console.log(this)
//output:-
// {}
//Sikhh............
// In NodeJS "this" keyword points to Empty Object, but in browser it will point to global Object means "window" object ko.


// code 6
// const user = {
//     name: "Rohit",
//     age: 30,
//     greet: function(){
//         console.log(this); 
//         console.log(`hi ${this.name}`);
//     }
// }

// user.greet();
//output:
// { name: 'Rohit', age: 30, greet: [Function: greet] }  // yaha per this == user.
// hi Rohit



// code 7
// const user = {
//     name: "Rohit",
//     age: 30,
//     greet: function(){
//         console.log(this);
//         console.log(this.name);
//     }
// }
// const user2 = {
//     name: "Mohit",
// }
// user2.greet = user.greet;
// user2.greet();
//output:-
// { name: 'Mohit', greet: [Function: greet] }
// Mohit


// Code 8
// function greet(){
//     console.log(this);
// }
// greet(); //jo is function ko invoke kar ta hai "this" keyword uss object ko point karta hai but yeha pe toh koi hai hi nahi that's why yeha pe "this" keyword global object ko point kar raha hai.
//output:-
// undefined "but yeh output 'strict mode' k bajeh se aaraha hai if 'non strict mode' mai run karenge toh isska output 'global object' aaye ga."

// Sikhh.............
// In normal function with non strict mode "this" keyword will point to global object
// In normal function with strict mode "this" keyword will point to undefined.
 

// code 9
//Situation:- Aagar hame bahut jada object mil jaye toh ham kaise handle karenge. if ham alag banayenge toh memory, code, time  ye saab bahut increase ho jayega. JO ki bahut bada problem hai.
//Solution:-
// function greeted(){
//     console.log(`hi ${this.name}`);
// };
// const user1 = {
//     name: "Rohit",
//     age: 30
// };
// const user2 = {
//     name: "Mohit",
//     age: 10
// };

// greeted(); //strict mode mai error dega. and non-strict mode mai output: hi Undefine.
// greeted.call(user1); //hi Rohit
// greeted.call(user2); //hi Mohit


// code 10
// function greeting(){
//   console.log(`hi ${this.name}`);
// }

function incrementAge(value, name){
  this.age+=value;
  this.name = name;
  console.log(this.age);
  console.log(this.name);
}

const user4 = {
  name: "Rohit",
  age: 30
};

/* ══ Call apply Bind ═══════════════════════════════════════════════ */

// incrementAge.call(user4); //output:- NaN undefined
// incrementAge.call(user4, 0, "",); //output:- 30  emptyspace in next line.
// incrementAge.call(user4, 5, "Mohit"); //output:- 35 Mohit
// but hum isse array k form mai pass karte hai toh "call" k jagah "apply" keyword ka use karte hai.
// incrementAge.apply(user4, [10, "rohan"]); //output:- 40 rohan
// const incr = incrementAge.bind(user2, 10, "Mohan");
// console.log(incr); //[Function: bound incrementAge]
// incr(); //output:- 20 Mohan

//Sikhh..........
//call, apply, and bind k through jis object se function ko invoke kar ta hai "this" keyword uss object ko point karta hai




// class

// class Person{
//   constructor(name, age){
//     this.name = name
//     this.age = age;
//   }
// }

// const p1 = new Person("Rohit", 20);
// console.log(p1); //output:- Person { name: 'Rohit', age: 20 }

// Sikhh..........
// "new" keyword behind the scene eak empty object create karta hai and then "this" keyword uss created empty object ko point karta hai.

// rohit bahiya k language mai: In class constructor, this will point to newly created object




// Arrow function: "this" keyword doesn't exist for arrow function, it's take from lexical(means just bahar wale  scope se) enviroment scope.

// Arrow code 1
// console.log(this); //output: {}  empty object in both case means strict and non-strict mode.

// const greete = ()=>{
//   console.log(this);
// }

// greete(); //output: {}  empty object in both case means strict and non-strict mode.


// Arrow code 2
// const user = {
//   name: "Rohit",
//   greet: function(){
//     console.log(this); //{ name: 'Rohit', greet: [Function: greet] }
//     function meet(){
//       console.log(this); //undefined. yeh output strict mode mai aata hai, and non-strict mode mai global object output mai aayega.
//     }
//     meet();
//   }
// }
// user.greet(); 


// Arrow code 3
// const usere = {
//   name: "mohan",
//   greet: function(){
//     const that = this;
//     function meet(){
//       console.log(that);
//     }
//     meet();
//   }
// }
// usere.greet();
// output:- { name: 'mohan', greet: [Function: greet] }


// Arrow code 4
// const stopWatch = {
//   second : 0,
//   start: function(){
//     setInterval(function(){
//       console.log(this.second);
//     }, 1000);
//   }
// }
// stopWatch.start();
// output:-
// NaN yeh repeat hoke aata rahega, yeh isliye aata hai kyoki "this" keyword setInterval k andar function ko point kar raha hai, aur uss function ke andar "this" keyword global object ko point kar raha hai, aur global object ke andar "second" property nahi hai isliye "undefined" aata hai, aur "undefined" + 1 = NaN.

// isse ham this and that k through solve kar sakte hai, but arrow function k through is problem ko solve karna bahut easy hai.

// Arrow code 4 with "that"
// const stopWatch = {
//   second : 0,
//   start: function(){
//     const that = this;
//     setInterval(function(){
//       that.second++;
//       console.log(that.second);
//     }, 1000); 
//   }
// }
// stopWatch.start();
// output:-
// 1 2 3 4 5 6 7 8 9 10 .... aise badhta jayega.


// Sikhh............
// "this" keyword doesn't exist for arrow function, it's take from lexical(means just bahar wale  scope se) enviroment scope. toh agar ham setInterval k andar arrow function ka use karenge toh "this" keyword stopWatch object ko point karega, aur "this.second" ki value 0 se start hoke 1,2,3... aise badhti jayegi.

// Arrow code 5 with arrow function
// const stopwatch = {
//   second : 0,
//   start: function(){
//     setInterval(()=>{
//       this.second++;
//       console.log(this.second);
//     }, 1000); 
//   }
// }
// stopwatch.start();
// output:-
// 1 2 3 4 5 6 7 8 9 10 .... aise badhta jayega.

// console.log(this); //output:- {}  empty object in both case means strict and non-strict mode.

// const user = {
//   name: "Rohit",
//   greet: ()=>{
//     console.log(this); //output:- {}  empty object in both case means strict and non-strict mode. kyuki "this" keyword arrow function ke andar nahi hota hai, toh yeh "this" keyword just bahar wale scope se lega, yaha koi outer scope nahi hai ye sidha eak object k ander hai.
//stopwatch wale case mai "setInterval arrow function" khud eak normal function k andar present hai that's why wo wala this keyword apne bahar wale scope means uss function ka this jis object ko point karega ussi object ko hi arrow function aandar wala this keyword point karega.But yeha pe this arrow function kisi function k andar present nahi means isska outer scope sidha global hai aur global scope ke andar "this" keyword empty object ko point kar raha hai, isliye output mai empty object aata hai.

//     console.log(this.name); //output:- undefined. yeh output strict mode mai aata hai, and non-strict mode mai global object output mai aayega. kyuki "this" keyword arrow function ke andar nahi hota hai, toh yeh "this" keyword just bahar wale scope se lega, aur bahar wala scope global scope hai, aur global scope ke andar "this" keyword empty object ko point kar raha hai, isliye output mai undefined aata hai. aur agar yeh non-strict mode mai run karenge toh global object ke andar "name" property nahi hai isliye output mai undefined aayega.
//   }
// }
// user.greet();
// output:-
// {}  empty object in both case means strict and non-strict mode.
// undefined. yeh output strict mode mai aata hai, and non-strict mode mai global object output mai aayega.


// code 1 for understanding "this" keyword in event listener.
// document.getElementById("first");
// button.addEventListener('click', function(){
//   console.log(this); //output:- <button id="first" style="height: 100px; width: 100px; background-color: blue;">Hello</button> yeh output aata hai kyuki "this" keyword event listener k andar function ko point kar raha hai, aur uss function ke andar "this" keyword button element ko point kar raha hai, isliye output mai button element aata hai.
// })


// code 2 for understanding "this" keyword in event listener with arrow function.
// document.getElementById("first");
// button.addEventListener('click', ()=>{
//   console.log(this); //output:- {}  empty object in both case means strict and non-strict mode. kyuki "this" keyword arrow function ke andar nahi hota hai, toh yeh "this" keyword just bahar wale scope se lega, aur bahar wala scope global scope hai, aur global scope ke andar "this" keyword empty object ko point kar raha hai, isliye output mai empty object aata hai.
// })




// Summary:-
// 1. "this" keyword is used to refer to the current object.

// 2. In normal function with non strict mode "this" keyword will point to global object but in browser it will point to "window" object, and in node js it will point to "global" object.

// 3. In normal function with strict mode "this" keyword will point to undefined. but in browser it will point to "window" object, and in node js it will point to "global" object. but agar ham strict mode mai run karenge toh "this" keyword undefined ko point karega, aur agar ham non-strict mode mai run karenge toh "this" keyword global object ko point karega.

// 4. In class constructor, this will point to newly created object.

// 5. "this" keyword doesn't exist for arrow function, it's take from lexical(means just bahar wale  scope se) enviroment scope. toh agar ham setInterval k andar arrow function ka use karenge toh "this" keyword stopWatch object ko point karega, aur "this.second" ki value 0 se start hoke 1,2,3... aise badhti jayegi.

// use of this and that:- "this" keyword ke value ko "that" variable mai store kar lete hai, aur phir "that" variable ka use karke hum "this" keyword ki value ko access kar sakte hai. yeh use hoga jab hum arrow function ka use nahi kar sakte hai, aur hum "this" keyword ki value ko access karna chahte hai. jaise ki setInterval k andar function ke andar "this" keyword global object ko point kar raha hai, toh hum "that" variable mai "this" keyword ki value ko store kar lete hai, aur phir "that" variable ka use karke hum "this" keyword ki value ko access kar sakte hai.

// 6. call, apply, and bind k through jis object se function ko invoke kar ta hai "this" keyword uss object ko point karta hai. 


//  "this" keyword is used to refer to the current object. "this" keyword normal function ke andar global object ko point karta hai, but agar ham strict mode mai run karenge toh "this" keyword undefined ko point karega, aur agar ham non-strict mode mai run karenge toh "this" keyword global object ko point karega. class constructor ke andar "this" keyword newly created object ko point karta hai. "this" keyword arrow function ke andar nahi hota hai, toh yeh "this" keyword just bahar wale scope se lega, aur bahar wala scope global scope hai, aur global scope ke andar "this" keyword empty object ko point kar raha hai, isliye output mai empty object aata hai. call, apply, and bind k through jis object se function ko invoke kar ta hai "this" keyword uss object ko point karta hai.

// rohit bahiya k language mai:
// this keyword: Global scope in Node Js: {}empty object
// Windows: window object
// Strict mode: this keyword will point to undefined.
// Non strict mode: this keyword will point to global object.

//function: this keyword, if someone invoke the method or function , this will point to that object. but if we invoke the function without any object then this will point to global object in non strict mode, and in strict mode this will point to undefined.

// Normal function: When no one is invoking it, then this will point to global object in non strict mode, and in strict mode this will point to undefined.

// Non Strict mode: Global object for node and browser