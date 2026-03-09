//Number
let a = 10;
let b = 345.6821;
console.log(b.toFixed(2)); //output: 345.68
console.log(b.toFixed(1)); //output: 345.7 issme ye round off kar diya

//Interesting fact
console.log(typeof (b.toFixed(1))); //output: string

console.log(b.toPrecision(5)); //output: 345.68
console.log(b.toPrecision(6)); //output: 345.682
console.log(b.toPrecision(4)); //output: 345.7  yeh bhi round off karta hai

//toPrecision bhi hame string hi return karta hai

console.log(b.toString());
//Number to string mai convert karne k liya ase karte hai.

//New tarika to create a number
let a1 = new Number(20); //output: [Number : 20]
console.log(typeof a1); //output: object
//Note: But isse hame use nahi karni chaiye

let a2 = new Number(20);
let b2 = new Number(20);
console.log(a2 == b2); //output: false because a2 and b2 alag alag object hai that's why ye alag refernce ko point karte hai
//issko aur better samjhne k liya case k through samjhte hai.
//case1
let obj1 = {
    name : "Rohit"
}
let obj2 = {
    name : "Rohit"
}
console.log(obj1 == obj2); //output: false
//because ye dono alag alag object ko point kar rahe hai.
//case2:
let obj3 = {
    name : "Rohit"
}
let obj4 = obj3;
console.log(obj3 == obj4);
//output: true b'coz ye obj1 and obj2 dono eak hi ko point kar rahe hai.

//Math Object
console.log(Math.abs(-4)); //output: 4
console.log(Math.PI); //output: 3.141592653589793
console.log(Math.LN10); //output: 2.302585092994046
console.log(Math.SQRT2); //output: 1.4142135623730951
console.log(Math.ceil(2.3)); //output: 3
console.log(Math.floor(2.3)); //output: 2
console.log(Math.log10(20)); //output: 1.3010299956639813
console.log(Math.max(20, 11, 3421, 12)); //output: 3421
console.log(Math.random()); //yeh iss range: [0, 1) mai value ko random suggest/generate karta hai
 
//find the number randomly between 1 to 9.
//1st step thinking
console.log(Math.random()*10);
//2nd step thinking
console.log(Math.floor(Math.random()*10)); //output: it is giving random number from 0 to 9
//3rd step thinking
console.log(Math.floor(Math.random()*10)+1); //output: it is giving random number from  1 to 10

// but still now we not find  1 to 9

//let's try for 1 to 6
console.log(Math.floor(Math.random()*6)+1); //output: it is giving random  number from 1 to 6

//Now let's try like 1 to 6 for 1 to 9
console.log(Math.floor(Math.random()*9)+1);

//General formula for this
//Math.floor(Math.random()*(total number of outcome))+1

//let's find the number randomly between 15 to 25
console.log(Math.floor(Math.random()*11)+15);

//Genenral formula
//Math.floor(Math.random()*(max-min)+1)+min)

//OTP Generate: 4digit: 1000 - 9999
console.log(Math.floor(Math.random()*(9999-1000))+1000);

