const orderDetail = {
    orderId : 123123,
    food: ["pizza","biryani","coke"],
    cost: 620,
    customer_name: "Rohit",
    customer_location: "Dwarka",
    Resturant_location: "Delhi"
}


// 1st step to understanding callback hell
// function placeOrder(callback){
//     console.log(`${orderDetail.cost} Payment is in progress.`);

//     setTimeout(()=>{
//         console.log(`payment is received and order get placed`);
//         orderDetail.status = true;
//         callback();
//     },3000)
// }

// function preparingOrder(){
//     console.log(`Your food preparation started ${orderDetail.food}`);

//     setTimeout(()=>{
//         console.log(`Your order is now prepared.`);
//         orderDetail.token = 123;
//         console.log(orderDetail);
//     },3000)
// }

// placeOrder(preparingOrder); //but aisse nhi resaon 2nd and 3rd step mai samajh aayega. and code run karke dekho.


// 2nd Step to understanding callback hell
// function placeOrder(Callback_ForPreparingOrder){
//     console.log(`${orderDetail.cost} Payment is in progress.`);

//     setTimeout(()=>{
//         console.log(`payment is received and order get placed.`);
//         orderDetail.status = true;
//         Callback_ForPreparingOrder();
//     },3000)
// }

// function preparingOrder(){
//     console.log(`Your food preparation started ${orderDetail.food}`);

//     setTimeout(()=>{
//         console.log(`Your order is now prepared.`);
//         orderDetail.token = 123;
//         console.log(orderDetail)
//     },3000)
// }

// function pickupOrder(){
//     console.log(`Delivery boy is on the way to pickup order ${orderDetail.restaurant_location}`);

//     setTimeout(()=>{
//         console.log(`I have picked up the order.`);
//         orderDetail.received = true;
//     })
// }

// placeOrder(()=>{
//     preparingOrder(); 
// });
// output:
// 620 Payment is in progress.
// payment is received and order get placed.
// Your food preparation started pizza,biryani,coke
// Your order is now prepared.
// {
//   orderId: 123123,
//   food: [ 'pizza', 'biryani', 'coke' ],
//   cost: 620,
//   customer_name: 'Rohit',
//   customer_location: 'Dwarka',
//   Resturant_location: 'Delhi',
//   status: true,
//   token: 123
// }
// yaha tak ka code hai basic callback function kesa kaam karta hai. function k under k function ko parameter(callback naam se) k roop mai pass karta hai fir usse call karte hai. issme pickup function ko call nahi kiya hai uusko aab preparing k ander callback k roop mai call karenge.


// 3rd step to understanding to callback code 1
// function placeOrder(Callback_ForPreparingOrder){
//     console.log(`${orderDetail.cost} Payment is in progress.`);

//     setTimeout(()=>{
//         console.log(`Payment is received and order get placed.`);
//         orderDetail.status = true;
//         Callback_ForPreparingOrder();
//     }, 10000)
// }

// function preparingOrder(Callback_ForPickupOrder){
//     console.log(`Your food preparation started ${orderDetail.food}`);

//     setTimeout(()=>{
//         console.log(`Your order is now prepared.`);
//         orderDetail.token = 123;
//         Callback_ForPickupOrder();
//     },10000)
// }

// function pickupOrder(Callback_ForDeliverOrder){
//     console.log(`Delivery boy is on the way to pickup order ${orderDetail.Resturant_location}`);

//     setTimeout(()=>{
//         console.log(`I have picked up the order.`);
//         orderDetail.received = true;
//         Callback_ForDeliverOrder();
//     },10000)
// }
// function deliverOrder(){
//     console.log(`I am on my way to deliver order ${orderDetail.customer_location}`);;

//     setTimeout(()=>{
//         console.log(`Order delivered Successfully.`)
//         orderDetail.delivery = true;
//         console.log(orderDetail);
//     },10000)
// }

// placeOrder(()=>{
//     preparingOrder(()=>{
//         pickupOrder(()=>{
//             deliverOrder();
//         });
//     })
// })

// Key Differences
// Aspect	Code 1	Code 2
// Data Flow	Implicit (uses global closure)	Explicit (passes data as params)
// State Management	Relies on outer scope orderDetail	Each function receives what it needs
// Testing	Hard to test functions in isolation	Easy to mock and test individually
// Multiple Orders	❌ Breaks (single global variable)	✅ Works (independent instances)
// Dependencies	Hidden	Clear and visible
// Real-World Problems with Code 1
// Doesn't scale - If two customers place orders simultaneously, the global orderDetail gets overwritten
// Hard to test - Can't easily unit test placeOrder() without the global context
// Tight coupling - Functions are tightly bound to a specific global variable
// Difficult to refactor - Adding features or debugging becomes complex
// Advantages of Code 2
// Data is passed explicitly - You see exactly what state each function uses
// Reusable - Same functions work for any order object
// Testable - Mock any order object and test functions independently
// Scalable - Handles multiple concurrent orders without conflicts
// Maintainable - Easier to debug and understand data flow
// Example: Why Code 1 Fails
// Code 1 issue - simultaneous orders interfere
// placeOrder(orderDetail1); // orderDetail becomes order1
// placeOrder(orderDetail2); // orderDetail becomes order2 - order1 is lost!

// 4rd step to understanding to callback code 2 with (orderDetail)
// function placeOrder(orderDetail, Callback_ForPreparingOrder){
//     console.log(`${orderDetail.cost} Payment is in progress.`);

//     setTimeout(()=>{
//         console.log(`Payment is received and order get placed`);
//         orderDetail.status = true;
//         Callback_ForPreparingOrder(orderDetail);
//     },3000)
// }

// function preaparingOrder(orderDetail, Callback_ForPickupOrder){
//     console.log(`Your food preparation started ${orderDetail.food}.`);

//     setTimeout(()=>{
//         console.log(`Your order is now prepared.`);
//         orderDetail.status = true;
//         Callback_ForPickupOrder(orderDetail);
//     },3000)
// }

// function pickupOrder(orderDetail,Callback_ForDeliverOrder){
//     console.log(`Delivery boy is on the way to pickup order ${orderDetail.Resturant_location}`);

//     setTimeout(()=>{
//         console.log(`I have picked up the order`);
//         orderDetail.received = true;
//         Callback_ForDeliverOrder(orderDetail);
//     },3000)
// }

// function deliverOrder(orderDetail){
//     console.log(`I am on my way to deliver order ${orderDetail.customer_location}`);

//     setTimeout(()=>{
//         console.log(`Order delivered Successfully.`)
//         orderDetail.delivery = true;
//     },3000)
// }

// placeOrder(orderDetail, (orderDetail)=>{
//     preaparingOrder(orderDetail, (orderDetail)=>{
//         pickupOrder(orderDetail, (orderDetail)=>{
//             deliverOrder(orderDetail);
//         })
//     })
// })   


// callback through promises.
function placeOrder(orderDetail){
    console.log(`${orderDetail.cost} Payment is in progress`);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(Math.random()>0.1){
                console.log("Payment is received and order get placed");
                orderDetail.status = true;
                resolve(orderDetail);
            }
            else{
                reject("Payment is Failed");
            }
        },3000)
    })
}


function preparingOrder(orderDetail){
    console.log(`Your food preparation started of ${orderDetail.food}`);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(Math.random()>0.05){
                console.log("Your order is now prepared");
                orderDetail.token = 123;
                resolve(orderDetail);
            }
            else{
                reject("Food items is not present at restaurant");
            }
        },3000)
    })
}


function pickupOrder(orderDetail){
    console.log(`Your food preparation started of ${orderDetail.food}`);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if (Math.random()>0.05){
                console.log("I have picked up the order");
                orderDetail.received = true;
                resolve(orderDetail);
            }
            else{
                reject("Delivery boy Unable to reach restaurant")
            }
        }, 3000)
    })
}


function deliverOrder(orderDetail){
    console.log(`I am on my way to deliver order ${orderDetail.customer_location}`);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("Order delivered succesfully");
            orderDetail.delivery = true;
            resolve(orderDetail);
        }, 3000)
    })
}


placeOrder(orderDetail)
.then((orderDetail)=>preparingOrder(orderDetail))
.then((orderDetail)=>pickupOrder(orderDetail))
.then((orderDetail)=>deliverOrder(orderDetail))
.then((orderDetail)=>{
    console.log(orderDetail);
})
.catch((error)=>{
    console.log("Error: ",error);
})
.finally(()=>{
    console.log("I am doing cleanup");
})
