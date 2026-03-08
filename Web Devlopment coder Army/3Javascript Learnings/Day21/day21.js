// prototype and classes

const obj = {
    name: "Rohit",
    age:38,
    greet: function(){
        console.log("Hello Ji");
    }
}

console.log(obj);
//output:-
// { name: 'Rohit', age: 38, greet: [Function: greet] }
console.log(obj.name);
console.log(obj.age);
obj.greet();
//output:-
// Rohit
// 38
// Hello Ji

// but eak second "hasOwnProperty"(method) function toh ham ne define kiya hi nahi toh phir ye output kaise de raha 
// isse se hum samjehenge prototype k bare mai.
console.log(obj.hasOwnProperty("name"))
//output:
// true

// ye dusra example hai ki ham ne toh koi function or method define kiya nahi hai toh ye output kaise aaya.
const arr = [10, 20, 30];
console.log(arr.length)
//output:-
// 3

const obj2 = {
    account : 30
}
console.log(obj2.account);
//output:-
// 30
console.log(obj2.name);
//output:-
// undefined

//but "hasOwnProperty" and "toString" function or method ka toh use kar sakte hai toh isska means ".name" ka kyu nahi.
//b'coz yeh prototype k concept k bajeh se ho raha hai.
//toh yeh kaise output dega usska syntax "obj2.__proto__ = obj;"  hai.

obj2.__proto__ = obj;

console.log(obj2.name);
//output:-
// Rohit

// for indepth knowledge read notion documentation of prototype and classes.

// jab koi object creat karta hai toh phele se baneye Object(means set of predefined methods or function) se automatic connect ho jata hai.
// that's why wo predefine methods and function ko use kar sakta hai.


// her person k liye hame alab object k sath alag function banna padega 
// const obj3 = {
//     name: "Rohit",
//     age: 30,
//     greet:function(){
//         console.log(`hello ${this.name}`);
//     }
// }

// const obj4 = {
//     name: "Mohit",
//     age: 20,
//     greet: function(){
//         console.log(`hello ${this.name}`);
//     }
// }

// const obj5 = {
//     name: "Mohan",
//     age:10,
//     greet: function(){
//         console.log(`hello ${this.name}`)
//     }
// }


// toh hame isse class and cunstructor k through karenge.
class Person{
    constructor (name, age){
        this.name = name;
        this.age = age;
    }

    sayHi(){
        console.log(`Hi ${this.name}`)

    }
}

const person1 = new Person("Rohit", 20);
const person2 = new Person("Mohit", 10);

console.log(person1.name);
console.log(person1.age);
console.log(person1.sayHi());
//output:
// Rohit
// 20
// Hi Rohit
// undefined "b'coz function ne kuch return nahi kiya hai."

console.log(person2.name);
console.log(person2.age);
console.log(person2.sayHi());
//output:
// Mohit
// 10
// Hi Mohit
// undefined "b'coz function ne kuch return nahi kiya hai."

console.log(person1);
console.log(person2);
console.log(obj)
//output:-
// Person { name: 'Rohit', age: 20 }
// Person { name: 'Mohit', age: 10 }
// { name: 'Rohit', age: 38, greet: [Function: greet] }

// but "person1 and person2" object ko print karne per uus me presenet function kyu nahi print ho raha jab ki "obj" object mai present function print ho raha hai?

// Aissa ho raha hai b'coz of DRY(don't repeat yourself) priniciple, "person1 and person2" connect hai "Person.prototype" se that's why dono eak hi "sayHi" function ko point kar rahe hai. And issi reason k bajah se "sayHi" function "person1 and person2" k respect mai unn k different data k hisab se kaam kar raha hai. 

// abb hame bank customer k liye program banana hai.
// toh kya ham name and age k liye naya variable baneyenge? bilkul nahi 
// issko ham solve karenge "inheritance" means "extends" keyword k through
class customer extends Person{
    constructor(name, age, account, balance){
        super(name,age);
        this.account = account;
        this.balance = balance;
    } 

    checkBalance(){
        return this.balance;
    }
}

const c1 = new customer("Mohan", 20, 12, 540);

console.log(c1)
console.log(c1.sayHi());
console.log(c1.checkBalance());
//output:-
// customer { name: 'Mohan', age: 20, account: 12, balance: 540 }
// Hi Mohan
// undefined "b'coz sayHi wale function mai kuch return nahi kiya hai."
// 540


// eak naya tarika object ko create karne ka
const obj5 = {
    name: "Rohit",
    age: 20
}

const obj6 = Object.create(obj5);
obj6.account = 10;

console.log(obj6);
console.log(obj6.name);
console.log(obj6.account);
//output:-
// { account: 10 } obj6 ka prototype obj5 hai, isliye console.log sirf obj6 ki **apni** property dikhata hai. name/age obj5 par hain, isliye print me nahi aate.
// Rohit
// 10