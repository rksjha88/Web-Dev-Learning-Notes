//zomato application.

function placeOrder(Callback){
    console.log(`Payment is in progress`);

    setTimeout(()=>{
        console.log("Payment is recived and order get placed");
        Callback();
    }, 3000);
}

function preparingOrder(Callback){
    console.log("Your food preparation started");

    setTimeout(()=>{
        console.log("Your order is now prepared");
        Callback();
    }, 3000)
}

function pickupOrder(Callback){
    console.log("Dilevery boy is on way to pickup order")

    setTimeout(()=>{
        console.log("I have picked up to the order");
        Callback();
    }, 3000)
}

function dileverOrder(){
    console.log("I am on my way to deliver order");

    setTimeout(()=>{
        console.log("Order delivered succesfully");
    },3000)
}

// placeOrder(preparingOrder); "aissa nahi karte "

placeOrder(()=>{
    preparingOrder(()=>{
        pickupOrder(()=>{
            dileverOrder();
        });
    });
})

// const Callback = ()=>{
//     preparingOrder();
// }


