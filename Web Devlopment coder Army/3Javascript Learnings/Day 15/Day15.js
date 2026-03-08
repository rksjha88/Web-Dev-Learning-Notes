// --- first view ---
// function handleClick(){
//     const element = document.getElementById("first");
//     element.textContent = "strike is coming";
// }


// --- second view ---
// const element = document.getElementById("second");
// element.onclick = function handleClick(){
//     element.textContent = "Strike is coming";
//     element.style.backgroundColor = "pink";
// }

// element.onclick = function handleClick(){
//     element.textContent = "I am the best";
//} //iss se ham ne second view wale function per overwrite kar diya hai.

//Note: second wale view mai dussra(means usske baad mai likha hua) function phele wale function ko overwrite kar deta hai means dono eak saath run karne per doosra function k sare rule apply hota hai but phele wale ka eak bhi nhi simple language mai first wale ko block kar deta hai . (yeh pura kaam second view mai hota hai)


// --- Third view ---
//Note: third wale view mai dono function eak sath run karne per dono k rule eak saath apply hota hai koi kisi ko block nahi karta.

// const element = document.getElementById("third");

// element.addEventListener('click', ()=>{  // iss ke parellel mai hi dblclick, mouseenter, etc bahut sare hote hai. 
//     element.textContent = "I am the best";
// });

// element.addEventListener('click', ()=>{
//     //element.textContent = "We are the best" //yeh upper wale ko overwrite karega because ye latest update hai.
//     element.style.backgroundColor = "blue";
//     element.style.color = "yellow";
// });


// --- fourth view ---
// 1st way yeh bas eak child pe kaam karega aur sabke liya alag se code likhna padega issme time aur mehnat dono hi jada lagega that's why isse manully likhna best way nahi hai. toh ham 2nd wale way ko prefer karenge.
// const child1 = document.getElementById("child1");
// child1.addEventListener('click', ()=>{
//     child1.textContent = "I am clicked";
// })

// 2nd way, eak hi baar mai sabko target kiya hai issme.
// const parent = document.getElementById("parent");
// console.log(parent.children);

// for(let child of parent.children){
//     child.addEventListener('click', ()=>{
//         child.textContent = "I am clicked";
//     })
// }


// --- fift view ---
// const grandparent = document.getElementById("grandparent");
// grandparent.addEventListener('click',(e)=>{
    //console.log(e); //event object return kar k deta hai iss mai bahut sare information present rehta hai. and sabhi function laga sakte hai.
    // e.stopPropagation();
//     console.log(e.target); // e.target se yeh pata chal jayega ki kis (element or div) pe click kiya hai.
//     console.log("Grandparent is clicked");
// },false)

// const parent = document.getElementById("parent");
// parent.addEventListener('click',(e)=>{
    // console.log(e)
//     console.log("Parent is clicked");
// },false)

// const child = document.getElementById("child");
// child.addEventListener('click', (e)=>{
//     console.log(e);
//     e.stopPropagation(); //iss se bublling off ho jayega.
//     console.log("child is clicked");
// },false)

// By default third argument means capture phase false rehta hai.
//capture phase on hai means true hai : toh Top se Down aaoge toh uss time pe event ko trigger kar diya jayega.
//capture phase off hai means false hai : toh Down to top (bublling phase) mai trigger kiya jayega.


// --- Sixth view ---
// 1st way
// const parent = document.getElementById("parent");

// parent.addEventListener(click, (e)=>{
//     //console.log(e.target);
//     e.target.textContent = "I am clicked";
// })

// 2nd way 
//yeh click function ko hatane k liye  use kiya jata hai.
// const parent = document.getElementById("parent");

// function handleClick(e){
//     e.target.textContent = "I am Clicked";
// }

// parent.addEventListener('click', handleClick);

// parent.removeEventListener('click', handleClick); //but iss se eak baar bhi nahi chalega.

// 3rd way iss se kaam se kaam eak baar chalega.
const parent = document.getElementById("parent");

function handleClick(e){
    e.target.textContent = "I am clicked";
    parent.addEventListener('click', handleClick);
}

parent.addEventListener('click', handleClick)



