// async await 

// 1st code
// function greet(){
//     return "rohit";
// }
// const response = greet();
// console.log(response);
//output:
// rohit

// 2nd code
// async function greet(){
//     return "rohit";
// }
// const response = greet()
// console.log(response)
//output:
// Promise { 'rohit' }

//seekh: async function always return a promise.

// 3rd code for normal output like first code
// async function greet(){
//     return "rohit";
// }
// const response = greet();
// response.then((data)=>console.log(data));
//output:
// rohit

// 3rd code ko aisse bhi likh sakte hai.
// async function greet(){
//     return new Promise((resolve, reject)=>{
//         resolve("Rohit");
//     })
// }
// const response = greet();
// response.then((data)=>console.log(data));
//output:
// rohit

// 4th code for error handling
// async function greet(){
//     return new Promise((resolve, reject)=>{
//         reject("Rohit")
//     })
// }
// const response = greet();
// response.then((data)=>console.log(data))
// .catch((error)=>{
//     console.log("Error:", error);
// })
//output:
// Error: Rohit


// yeh hamne pichla class mai dekha tha but yeh tarika hamre liye familiar nahi hai.
// fetch("https://api.github.com/users")
// .then((response)=>response.json())
// .then((data)=>console.log(data));

// const response = await fetch("https://api.github.com/users");
// const data = await response.json();
// console.log(data); 
// console.log("hello"); yeh kaam independent hai but phir bhi yeh pause ho jayega. that's why ham isse async function mai daal denge.
// aise:
// async function github(){
//     console.log('hello ji')
//     const response = await fetch("https://api.github.com/users");
//     const data = await response.json();
//     console.log(data);
// }
// console.log(github());
// console.log('hello');
// eak note: phele ham upper ki tarah await function ka use bina async k use nahi kar sakte thee but 2022 se aise system ho sakta hai. but kabhi await ko independently nahi likhna chaiye b'coz aisse karna accha nahi hota.

// aab hum isse data ka use karke eak project bananyenge.
// index.html, index.js, day20.js




// zomato programm with using async await
// const orderDetail = {
//     orderId: 123123,
//     food: ["Pizza","biryani","coke"],
//     cost: 620,
//     customer_name:"Rohit",
//     customer_location:"Dwarka",
//     resturant_location:"Delhi"
// }

// function placeOrder(orderDetail){
//     console.log(`${orderDetail.cost} Payment is in progress.`);

//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             if(Math.random()>0.1){
//                 console.log("Payment is received and order get placed");
//                 orderDetail.status = true;
//                 resolve(orderDetail);
//             }
//             else{
//                 reject("Payment is failed");
//             }
//         }, 10000)
//     })
// }

// function preparingOrder(orderDetail){
//     console.log(`Your food preparation started of ${orderDetail.food}`);

//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             if(Math.random()>0.05){
//                 console.log("Your order is now prepared");
//                 orderDetail.token = 123;
//                 resolve(orderDetail);
//             }
//             else{
//                 reject("Food item is not present at restaurant");
//             }
//         }, 10000);
//     })
// }

// function preparingOrder(orderDetail){
//     console.log(`Your food preparation started of ${orderDetail.food}`);

//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             if(Math.random()>0.05){
//                 console.log("Your order is now prepared");
//                 orderDetail.token = 123;
//                 resolve(orderDetail);
//             }
//             else{
//                 reject("Food item is not persent at restaurant");
//             }
//         }, 10000)
//     })
// }

// function pickupOrder(orderDetail){
//     console.log(`Delivery boy is on way to pickup order from ${orderDetail.resturant_location}`);

//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             if(Math.random()>0.05){
//             console.log("I have picked up the order");
//             orderDetail.received = true;
//             resolve(orderDetail);
//             }
//             else{
//                 reject("Delivery boy Unable to reach restaurant")
//             }
//         }, 10000)
//     })
// }

// function deliverOrder(orderDetail){
//     console.log(`I am on my way to deliver order ${orderDetail.customer_location}`);

//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("Order delivered succesfully");
//             orderDetail.delivery = true;
//             resolve(orderDetail);
//         }, 10000)
//     })
// }

// async function ordering(){
//     try{
//         const response1 = await placeOrder(orderDetail);
//         const response2 = await preparingOrder(response1);
//         const response3 = await pickupOrder(response2);
//         const response4 = await deliverOrder(response3);

//         console.log(response4);
//     }
//     catch(error){
//         console.log("Error:",error);
//     }
// }

// ordering();



// Jab eak hi sath parrelel mai data ko fetch karwa k lana ho tab 

// ye code line by line data ko fetch karke layega.
// async function userDetail(params) {
//     const comment = await fetch("userComment");
//     const photos = await fetch("userPhoto");
//     const chat = await fetch("chat");
// }

// but eak sath data ko fetch karke lane k liye ye code use hoga.\
async function userDetail(params){
    const [comment, photos, chat] = await Promise.all([fetch("userComment"), fetch("photo"), fetch("chat")]);
}