// console.log("hello world start");
// const p1 = fetch("https://api.github.com/users");
// console.log(p1);
// console.log("hello world end")


// console.log("hello world start");
// const p1 = fetch("https://api.github.com/users");
// p1.then((response)=>{
//     console.log(response);
// })
// console.log("hello world end");


// console.log("hello world start");
// const p1 = fetch("https://api.github.com/users");
// p1.then((response)=>{
//     console.log(response.json());
// })
// console.log("hello world end");


// console.log("hello world start");
// const p1 = fetch("https://api.github.com/users");

// const p2 = p1.then((response)=>{
//     return response.json();
// })

// console.log(p2);

// p2.then((response)=>{
//     console.log(response);
// })
// console.log("hello world end");


// console.log("hello world start");
// fetch("https://api.github.com/users")
// .then((response)=>{
//     return response.json();
// })
// .then((response)=>{
//     console.log(response);
// })
// console.log("hello world end");

// fetch("https://api.github.com/users")
// .then((response)=>{
//     return response.json();
// })
// .then((response2)=>{
//     console.log(response2);
//     const parent = document.getElementById("first");

//     for(let i=0; i<response2.length; i++){
//         const image = document.createElement("img");
//         image.src = response2[i].avatar_url;
//         image.style.width = "100px";
//         image.style.height = "100px";
//         parent.append(image);
//     }
// })

// fetch("https://api.github.com/userrs")
// .then((response)=>{
//     if (!response.ok){
//         throw new Error("Network response was not ok");
//     }
//     return response.json();
// })
// .then((data)=>{
//     console.log(data);
// })
// .catch((error)=>{
//     console.log(error.message);
// })


// const p1 = new Promise((resolve, reject)=>{
//     resolve("hi"); // if resolve nahi chalega to catch means reject chalega.
//     reject("hello");
// })
// p1.then((response)=>{
//     console.log(response);
// }).catch((error)=>{
//     console.log(error);
// })


const orderDetail = {
    orderId : 123123,
    food : ["pizza", "biryani", "coke"],
    cost : 620,
    customer_name : "Rohit",
    customer_location : "Dwarka",
    Resuturant_location : "Delhi"
}

function placeOrder(orderDetail){
    console.log(`${orderDetail.cost} Payment is progress`);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{

            if(Math.random()>0.1){
                console.log(`Payment is received and order get placed`);
                orderDetail.status = true;
                resolve(orderDetail);
            }
            else{
                reject("Payment is failed");
            }
        }, 3000)  
    }) 
}

function preparingOrder(orderDetail){
    console.log(`Your food preparation started ${orderDetail.food}.`);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(Math.random()>0.05){
                console.log(`Your order is now prepared.`);
                orderDetail.token = 123;
                resolve(orderDetail);
            }
            else{
                reject("Food item is not present at restaurant");
            }
        },3000)
    })   
}

function pickupOrder(orderDetail){
    console.log(`Delivey boy is on the way to pickup order ${orderDetail.restaurant_location}`);
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(Math.random()>0.05){
                console.log(`I have picked up the order.`);
                orderDetail.received = true;
                resolve(orderDetail);
            }
            else{
                reject("Delivery boy Unable to reach restaurant");
            }
            
        },3000)
    })
}

function deliverOrder(orderDetail){
    console.log(`I am on my way to deliver your order.`);
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log(`Order delivered successfully.`);
            orderDetail.delivery = true;
            resolve(orderDetail);
        },3000)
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
    console.log("Error: ", error);
})
.finally(()=>{
    console.log("I am doing cleanup");
})