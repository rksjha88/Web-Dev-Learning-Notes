const newElement = document.createElement("h2");
newElement.textContent = "Strike is coming";
newElement.id = "second";

//Select element
const element = document.getElementById("first");
element.before(newElement); //yeh usske pahle print karwane k liya
element.after(newElement); //yeh usske baad mai print karwane k liya

const newElement2 = document.createElement('h3');
newElement2.textContent = "Diwali aa rahi hai";
newElement2.id = "third";
// newElement2.className = "diwali"; //yeh class ko create karne ka best practice nahi hai.
// newElement2.className = "Holi"; // Aab uss class ka naam holi ho jayega.
// newElement2.className += " Holi"; //ham thoda dimag laga k likhange toh class ka naam "Diwali Holi" ho jayega but hame iss sa aage chalke problem(confusing) ho sakta hai
newElement2.classList.add("diwali"); //yeh best tarika hai class ko assign karne ka
newElement2.classList.add("holi");  // yeh bhi diwali k saath arram se attach ho jayega
// newElement2.classList.remove("diwali"); //yeh class ko delete karne k liya use hota hai

newElement2.style.backgroundColor = "pink";
newElement2.style.fontSize = "20px";
newElement2.setAttribute("hello","ji"); // class k bagal ye aise show hoga: hello="ji". ye name and value set karne k liye use hota hai.

element.before(newElement2);

console.log(newElement2);

//Abb tak sikha ki kisi naya element ko create karke uss element ko before after dalne sikha eak html mai pahle se present element k respect mai.

// const list = document.createElement("li");
// list.textContent = "Milk";
// const list2 = document.createElement("li");
// list2.textContent = "panner";
// const list3 = document.createElement("li");
// list3.textContent = "ghee";
// const list4 = document.createElement("li");
// list4.textContent = "curd";

// const unorderElement = document.getElementById("listing");

// unorderElement.append(list, list2); // last se add karta hai.
// // unorderElement.append(list2); // issko comment kar diya issliya upper wale mai hi add kar diya.
// unorderElement.prepend(list3); // starting mai add karta hai 

// unorderElement.children[1].after(list4);


//Real world mai aiise hi backend se data aayaga. but ye accha tarika nahi hai because ya har bar UI mai change karega
// const arr = ["Milk", "curd", "ghee", "paneer", "raberi", "basundi"];

// const unorderElement = document.getElementById("listing");

// for(let food of arr){
//     const list = document.createElement("li");
//     list.textContent = food;
//     unorderElement.append(list);
// }

//ye hai best way hai isse hamare UI pe jod nahi padega.
const arr = ["Milk", "curd", "ghee", "paneer", "raberi", "basundi"];

const unorderElement = document.getElementById("listing");
const fragment = document.createDocumentFragment();

for(let food of arr){
    const list = document.createElement("li");
    list.textContent = food;
    fragment.append(list);
}

unorderElement.append(fragment);

//if fragment method exist nahi karta tab uska alternative
// const arr = ["Milk", "curd", "ghee", "paneer", "raberi", "basundi"];

// const unorderElement = document.getElementById("listing");
// const arrays = [];

// for (let item of arr){
//     const listItem = document.createElement("li");
//     listItem.textContent = item;
//     arrays.push(listItem);
// }

// unorderElement.append(...arrays);

// console.log(arrays)


// const s1 = document.getElementById("first");
// s1.remove();
