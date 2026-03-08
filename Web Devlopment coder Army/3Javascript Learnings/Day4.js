 //Operator

//Arithmetic
console.log(2+5);
console.log(2-5);
console.log(2*5);
console.log(6/2);
console.log(5%2);
console.log(5**3);

//Assignment Operator
let x = 20;
let y = 10;
console.log(x > y); //output: true
console.log(x < y); //output: false
console.log(x >= y); //output: true
console.log(x <= y); //output: false
console.log(x == y); //output: false but data type ko match karke check karta hai
console.log(x === y); //output: false ye strictly check karta hai means first ye datatype ko check if same raha toh aage proceed karega nahi toh wahi stop ho jayega.

//Note: JavaScript  comparision karte time string wale number ko number mai convert kar deta hai 

let z = "120";
let a = Number(z);
console.log(a);

//NaN = Not a Number

//let a = "121ac";
//let b = Number(a);
//console.log(b); // output: NaN
//console.log(0/0); //output: NaN
//console.log(typeof b);

// Number to string conversion
//let a = true;
console.log(Number(true)); //output: 1
console.log(Number(false)); //output: 0
console.log(Number(undefined)); //output: NaN
console.log(Number(null)); //output: 0

//Rule of JavaScript is defined by ECMA 262

//console.log(String(false)); //output: false
//console.log(typeof (String(false))); //output: string
//aisse hi hum true, null, and undefine ko bhi string mai convert kar sakte hai.

//Boolean Conversion
console.log(Boolean(10)); //output: true
//Note: issme sabhi value dalne par output true hi aayega except 0. aisse hi string k case mai except empty string sabhi value output mai true hi return karega.

console.log(Boolean(null)); //output: false
console.log(Boolean(undefined)); //output: false

//Computer Science Challange
let a1 = 0.1;
let b = 0.2;
let c = a1 + b;
console.log(c) //output: 0.30000000000000004

//Note : Decimal to binary conversion detailed explanation in JavaScript documentation session 4.

//Note: null is loosely equal to undefined only.
console.log(null == undefined);
console.log(null === undefined); 

console.log(null == 0); //false but see next line
console.log(Number(null)) //output: 0

console.log(null == ""); //output: false
console.log(null == false); //output: false

console.log(null == true); //output: false

//>, >=, >=, <= (null number mai convert ho jata hai)
console.log(null >= 0); //output: true
console.log(null <= 0); //output: true

console.log(null > 0); //output: false
console.log(null < 0); //output: false

//undefine convert hota hai (NaN) mai
console.log(null >= undefined); //output: false
console.log(undefined >= 0); //output: false

//Note: Captial "A" start with 65 in ascii table and small "a" start with 97. 
console.log("Rohit" > "Mohit"); //output: true because of ascii value
console.log("Rohit" > "mohit"); //output: false because of ascii value

console.log(10 > "10"); //output: false
console.log(10 >= "10"); //output: true
console.log(10 >= true); //output: true
console.log(10 < true); //output: false
console.log(10 < true); //output: false

console.log(null >= ""); //output: true
console.log(null > ""); //output: false
console.log(NaN == NaN); //output: false


//loop kaise kaam karta hai

//for loop
for(let i = 0; i < 5; i++){
    console.log(i);
}

//while loop
let i1 = 0;
while (i1<10){
    console.log(i1);
    i1++;
}

//do while loop
let i2 = 0;
do{
    console.log(i2);
    i2++;
}while(i2<10);


//if else condition
let age = 15;
if(age >= 18){
    console.log("Eligible for Vote");
}
else{
    console.log("Not eligible for vote");
}

//code for kid , young and old
let age1 = 20;
if (age < 18){
    console.log("kid");
}
else if(age >= 60) {
    console.log("Old");
}
else{
    console.log("young");
}


//Logical Operator
//&& (And), ||(Or)
//&& operator means dono true hona chaiye
//|| Operator means dono mai se eak value true hona chaiye.

//code: 
let a2 = "Rohit";
let b2 = "Mohit";
let c2 = a2 && b2;
console.log(c2); //output: Mohit

//code:
let a3 = "";
let b3 = "mohit";
let c3 = a3 && b3;
console.log(c3) //output: blank line kuch nahi aayega output mai.

//code:
let a4 = "Rohit";
let b4 = "";
let c4 = a4 && b4;
console.log(c4); //output: blank line kuch nahi aayega output mai.

//Note: 
//&&: If first value is false, it will return the first value itself. If first value is true, it will return second.

// || or
let a5 = 0;
let b5 = 20;
console.log (a || b);
//&&: If first value is true, it will return the first value itself. If first value if false It wil return second.

//!= Not equal to 
console.log(5 != 5);                                                                                                                                                                                                                                                                                                               

console.log(typeof "42");
