//Foreach, Filter , Map , Reduce and Set


// forEach method.
// 1st code
// const arr = [10, 30, 20, 40, "rohit", 80]
// arr.forEach((number)=>{
//     console.log(number);
// })
// output: 10
// 30
// 20
// 40
// rohit
// 80

//2nd Code
// const arr = [10, 20, 40, 30, 50, 80];
// arr.forEach((number, index, arr)=>{
//     console.log(number, index, arr);
// })
// number argument mandotary hai and index and arr need k hisab se enter karte hai.
// output:
// 10 0 [ 10, 20, 40, 30, 50, 80 ]
// 20 1 [ 10, 20, 40, 30, 50, 80 ]
// 40 2 [ 10, 20, 40, 30, 50, 80 ]
// 30 3 [ 10, 20, 40, 30, 50, 80 ]
// 50 4 [ 10, 20, 40, 30, 50, 80 ]
// 80 5 [ 10, 20, 40, 30, 50, 80 ]

// 3rd Code
// Use case of forEach loop.
// const arr = [10, 20, 40, 30, 50, 80];
// let sum = 0;
// arr.forEach((number)=>{
//     sum += number;
// })
// console.log(sum);


// filter method.
// filter method yeh eak naya array return karta hai. ye main array mai kuch change nahi karta hai.
// const arr = [10, 20, 390, 20, 20, 20];
// if condition is "true : slected" or "false : not selected"
// const newArr = arr.filter((number)=> number > 20);
// const newArr = arr.filter((number)=> {return number > 20}); // alternative way
// console.log(newArr);
// output: [ 390 ]

// Aab ham khud ka method bannane ka try karega. 
// upper jo hame kiya ussko kal wale example se samjhte hai.
// const obj = {
//     name: "Rohit",
//     deposit: function(amount){
//         console.log(amount);
//     }
// }
// obj.deposit(100);

// const arr = [10, 20, 20, 30, 40, 50, 50];
// //      // const compare = (number)=>{number>25};
// arr.filtering = function(compare){
//     const ans = [];
//     for(let num of this){
//         if (compare(num)){
//             ans.push(num);
//         }
//     }
//     return ans;
// }

// const newArr = arr.filtering((num)=> num > 25);
// console.log(newArr);
// output: [ 30, 40, 50, 50 ]
// ye method bass isse array pe lagega.

// Aab ham generic method banayenge jo har jagah lagega.
// Iske liye ham prototype ka use karenge.
Array.prototype.filtering = function(compare){
    const ans = [];
    for(let num of this){    
        if (compare(num)){
            ans.push(num);
        }
    }
    return ans;
}    
// Ab ye method har jagah lagega. kyuki hamne prototype me add kar diya hai.

// const arr = [10, 20, 20, 30, 40, 50, 50];
// const newArr = arr.filtering((num)=> num > 25);
// console.log(newArr);
// output: [ 30, 40, 50, 50 ]

// const arr2 = [5, 15, 25, 35, 45, 55];
// const newArr2 = arr2.filtering((num)=> num < 25);
// console.log(newArr2);
// output: [ 5, 15 ]


// Map filter

// const arr = [10, 30, 40, 50, 80, 90];
// const newArr = arr.map((number)=> number * 2);
// console.log(newArr);


// Real world use case of filter and map.
const products = [
  // Electronics
  { id: 1, name: "Laptop", category: "Electronics", price: 1200, inStock: true },
  { id: 2, name: "Headphones", category: "Electronics", price: 200, inStock: true },
  { id: 3, name: "Smartphone", category: "Electronics", price: 800, inStock: false },
  { id: 4, name: "Monitor", category: "Electronics", price: 300, inStock: true },
  { id: 5, name: "Keyboard", category: "Electronics", price: 75, inStock: true },

  // Books
  { id: 6, name: "The Hobbit", category: "Books", price: 25, inStock: true },
  { id: 7, name: "A Brief History of Time", category: "Books", price: 30, inStock: true },
  { id: 8, name: "Dune", category: "Books", price: 28, inStock: false },

  // Appliances
  { id: 9, name: "Coffee Maker", category: "Appliances", price: 150, inStock: false },
  { id: 10, name: "Blender", category: "Appliances", price: 80, inStock: true },
  { id: 11, name: "Toaster", category: "Appliances", price: 45, inStock: true },
  { id: 12, name: "Microwave Oven", category: "Appliances", price: 220, inStock: true },

  // Clothing
  { id: 13, name: "T-Shirt", category: "Clothing", price: 20, inStock: true },
  { id: 14, name: "Jeans", category: "Clothing", price: 60, inStock: false },
  { id: 15, name: "Jacket", category: "Clothing", price: 110, inStock: true },

  // Home Goods
  { id: 16, name: "Desk Lamp", category: "Home Goods", price: 35, inStock: true },
  { id: 17, name: "Scented Candle", category: "Home Goods", price: 15, inStock: true },
  { id: 18, name: "Picture Frame", category: "Home Goods", price: 22, inStock: false },

  // Groceries
  { id: 19, name: "Organic Apples", category: "Groceries", price: 5, inStock: true },
  { id: 20, name: "Artisan Bread", category: "Groceries", price: 8, inStock: true }
];

// const newProduct = products.filter((product)=> product.price > 50).sort((a, b)=> a.price - b.price);
// console.log(newProduct);

// const productNames = products.map((product)=> ({name: product.name, price: product.price}));
// console.log(productNames);

// const newProduct = products.filter((product)=> product.price > 50).sort((a, b)=> a.price - b.price).map((product)=> ({name: product.name, price: product.price}));
// console.log(newProduct);

// const totalPrice = products.reduce((accumulator, currentValue)=>{
//     if(currentValue.inStock)
//         return accumulator+currentValue.price;
//     else
//         return accumulator
// },0);
// console.log(totalPrice);


// Data Structure: set
// const arr = [10, 20, 30, 20, 22, 92, 92, 83, 82, 29];
// console.log(arr);

// const s1 = new Set(arr);
// s1.add(11);
// console.log(s1);
// console.log(s1.has(20)); 
// s1.delete(10);
// console.log(s1);
// s1.clear();
// console.log(s1);


// Real life use Case.
// const email = ["we@gcom", "if@gcom", "som@gcom", "ds@gcom", "we@gcom"];

// const uniqueEmail = new Set(email);
// console.log(uniqueEmail);

// const uniqueEmail = [...new Set(email)];
// console.log(uniqueEmail);


// Map dataStructure

// 1st code
// const m1 = new Map([
//     ["Rohit", 40],
//     [2, "Rohit"],
//     [true, 11],
//     [[10,20,30],"Mohit"]
// ]);

// console.log(m1);

// 2nd code
// const m1 = new Map([
//     ["Rohit", 40],
//     [2, "Rohit"],
//     [true, 11],
//     [[10,20,30],"Mohit"]
// ]);

// m1.set({name:"Manish", age:"20"}, false);

// console.log(m1);
// console.log(m1.set({name: "manish", age:20}, false));
// console.log(m1.has("Rohit"));
// console.log(m1.get(true));
// console.log(m1.size);
// m1.clear();
// console.log(m1);

// ISSPE ITERATION KARENGE
// 3rd code
// const m1 = new Map([
//     ["Rohit", 40],
//     [2, "Rohit"],
//     [true, 11],
//     [[10,20,30],"Mohit"]
// ]);
// console.log(m1);
// for (let [key, value] of m1){
//     console.log(key, value);
// }