//JavaScript is a single threaded and synchronous language.

// --- 1st STEP --- 
console.log("first");
console.log("Second");
console.log("Third");
//output:
//first
//Second
//Third
//ye parrellely execute nahi hota line by line execute hota hai.yahi matlab hai single threaded and synchronous ka.

// --- 2ND STEP ---
console.log("first");
let sum = 0;
for (let i=0; i<3000000000; i++)
    sum+= i;
console.log(sum);
console.log("last");
//output:
//first
//last
//value of sum
//jab tak for loop chalega means calculation k time koi bhi aur matlab dusra task execute nahi hoga.

// --- 3RD STEP ---
// console.log("Hello ji");
// setTimeout(()=>{
//     console.log("Time Out Excuted");
// }, 5000);
// console.log("I am the end");
//output:
//Hello ji
//I am the end
//Time Out Excuted
//yeh kaise ho raha hai? yeh toh javaScript k hissab se possible nahi hai toh isska reason kya hai?

// --- 4TH STEP ---
// console.log("Hello ji");
// setTimeout(()=>{
//     console.log("Time Out Excuted 1");
// }, 5000);
// setTimeout(()=>{
//     console.log("Time Out Executed 2");
// }, 6000);
// console.log("I am the end");
//output:
//Hello ji
//I am the end
//Time Out Excuted 1
//Time Out Excuted 2 "print after one second from 'Time Out Excuted 1' means koi toh hai jo insaab chijo ko handle kar raha hai because javaScript iss chiz ko handle nahi kar sakta."

// --- 5TH STEP ---
// console.log("Hi ji");

// const button1 = document.getElementById("button1");
// button1.addEventListener('click',()=>{
//     console.log("Button 1 is clicked");
// })

// const button2 = document.getElementById("button2");
// button2.addEventListener('click',()=>{
//     console.log("Button 2 is clicked");
// })

// const button3 = document.getElementById("button3");
// button3.addEventListener('click',()=>{
//     console.log("Button 3 is clicked")
// })
//yeh kaise eak saath kam karta hai .

//Basically API is the function call jiska code appan logo ko visible nahi hota hai. 

// --- 6TH STEP ---
console.log("Start the Operation");

fetch("https://api.github.com/users").then(()=>{
    console.log("Git Hub user info");
})

console.log("end of operation");