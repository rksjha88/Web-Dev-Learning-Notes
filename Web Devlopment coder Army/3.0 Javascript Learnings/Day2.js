// Invention in 1995 by Brendan Eich in 10 days
// variable kaise banate hai.
let name = "Rohit";
let age = 20;
age = 30;

console.log(name, age);
// Abb age ki value 30 hojaye ga but pahale 20 tha
 const account = 1234;
// account = 23; ye error dega that's why iss line ko comment kar diya.

// old tarika hai
var a = 10;
var a = 20;
console.log(a); // output: 20

//Let and var mai difference: var ka use karke ham eak hi variable ko bahut bar use kar sakte hai. but let mai aisse nahi kar sakte.
if(true){
    var a = 20;
}
console.log(a);
//var variable scope ka respect nahi karta hai yeh bas function ka respect karta hai
function fun(){
    var c = 20;
}
console.log(c); //yeh output nahi dega error show karega

//issliya hum abb var ka use nahi karte.

//datatype
//primitive datatype
//number, string, boolean, undefined, null, bigint, symbol
//Non primitive Data type
//array , object, function

//number
let a = 10;
let b = 2.36;
console.log(a, b);
//output : 10, 2.36

//string
let c = "strike is coming";
let d = "Anjali";
console.log(c,d);
//output: strike is coming Anjali
//Note : string ko likhne k liya hum single & double quote dono ka use kar sakte hai.

//boolean
let login = true;
let f = false;
console.log (login, f); // output: true, false

//undefined
let user1;
console.log(user1);
//Note : Const ko kabhi khali nahi chor sakte hai.

//bigint
let num = 23214682348192124n;
console.log(num); //23214682348192124n

//null
let weather = null;
weather = current_weather("Dwarka"); //25
//null //yeh tab hoga jab data fetch nahi hoga.
//undefined // yeh variable database mai hai hi nhi

//symbol
const id1 = symbol("id");
console.log(id1); //output: symbol(id)
const id2 = symbol("id");
console.log(id2 == id1); //output : false

//Array
let arr = [10, 20, 11, "Rohit", true];
console.log(arr);// output : [10, 20 11, 'Rohit', true]

//object
let user = {
    name : "Rohit",
    account: "12312",
    age: 18,
    category: 'gen'
}

//function
function add(){
    console.log("Hello");
}
add(); //output: Hello

//Note: Javascript mai hum function ko variable mai store kar sakte hai.
let s = function add(){
    console.log("Hello")
}
console.log(s) //output: [function: add]

//function ko hum aise bhi call kar sakte hai.
s(); //output: Hello

//kisi ka type find karne k liya hum typeof ka use karte hai.
console.log(typeof s); //output: function
console.log(typeof num); //output: bigint
console.log(typeof weather); //output: object

//Bug of Javascript ye null ko object type batata hai.
console.log(typeof null); //output: object

console.log(typeof arr); //output: object
//ye bug nahi hai Javascript mai, array object hi hota hai.

//Note: Sabhi Non-primitive datatype ka type object hi hota hai.
//Primitive datatype is immutable.

let a = 10;
a = 20; // yeh naya value banata hai memory mai, purana value nahi badalta hai.
console.log(a); //output: 20

let str = "Rohit";
str = "Mohan";
console.log(str); //output: Mohan

//But idhar toh aissa lag raha hai ki ya primitive datatype mai value change ho rahi hai but ye actual mai ya rohit ko chhod kar mohan ko point kar raha hai memory mai thik aise hi a 10 ko chhod kar 20 ko point kar raha hai.

//isska prove:
let str1 = "Rohit";
str1[0] = "M";
console.log(str1); //output : Rohit
//ya dekho yeha pe value change nahi hui if mutable hota toh output mohit aana chahiye tha but aisa nahi hua.

//Note: Non-primitive datatype is mutable.
let arr1 = [10, 20, 30];
arr1.push[90];
console.log(arr1); //output: [10, 20, 30, 90]

arr1[0] = 70;
console.log(arr1); //output : [70, 20, 30, 90]

//check for object
let obj = {
    name: "Mohan",
    age: 20
}
console.log(obj.name); //output: Mohan
console.log(obj.age); //output: 20

//aab ham name ka value change karenga 
obj.name = "Rohit";
console.log(obj); //output: { name: 'Rohit', age: 20 }

//primitive data type alag alag memory mai store hota hai (alag alag copy banata hai) but non-primitive data type same memory location ko point karta hai.
let obj2 = obj;
obj2.name = "Rohan";
console.log(obj); //output: { name: 'Rohan', age: 20 }
