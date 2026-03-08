// we need to revise it properly. mainly part seven, eight and nine. because in part seven we have written code for custom react and custom reactdom but it is not working properly. then we give part seven to chatBot and it will give the proper working code for custom react and custom reactdom. so that part eight code is working properly without cdn links of react and reactdom. and in part nine we have written code which is totally depend on cdn links of react and reactdom. so that code is also working properly without cdn links of react and reactdom. so we need to revise it properly. so that we can understand it properly.


/* ════ partOne of day1 ════ */
// Problem 1: Creating Elements with Raw Dom.
// Create a h1 element using Js

// const element1 = document.createElement('h1');
// element1.textContent = "Hello Coder Army";
// element1.className = 'element';
// element1.id = 'first';
// element1.style.fontSize = "30px";
// element1.style.backgroundColor = "orange";
// element1.style.color = "white";

// const element2 = document.createElement('h1');
// element2.textContent = "Strike is launched";
// element2.className = 'element';
// element2.id = 'second';
// element2.style.fontSize = "20px";
// element2.style.backgroundColor = "pink";
// element2.style.color = "blue";

// const root = document.getElementById('root');
// root.append(element1);
// root.append(element2);



/* ════ partTwo of day1 ════ */
// agar hame aaisse hi bahut sare element create karna hai tab hum kya copy paste karte rahenge? ki koi dusra tarika use karenge 
// ussi dusre tarike ki khoj mai react ka jaanam hua. ki hame jada gadha majduri na karna pade and bematlab code complex na ho. And jab hum baad me crud operation kare toh woh easily ho jaye.

// first thaught for it. ki kaise?
// function ka use kar k.....

/* ════ first thaught of REACT creation ══════════════════════════════════════════════════════════ */

// attributes = {
//     className: "element",
//     id:"first"
// }

// element = {
//     tag: "h1",
//     textContent:"Hello Coder Army",
//     className:"element",
//     id:"first"
// }

// function createElement(tag, attributes, children){
//     const element = document.createElement(tag);
//     element.textContent = children;

//     for(const key in attributes){
//         element[key] = attributes[key];
//     }

//     return element;
// };

// const element1 = createElement("h1", {className:"element", id:"first"}, "Hello Coder Army");
// const element2 = createElement("h2", {className:"element", id:"second"}, "Strike is launched");

// const root = document.getElementById('root');
// root.append(element1);
// root.append(element2);



/* ════ partThree of day1 ════ */
// abb hum style ko add karenge........... usske liye hame alag tarika sa code likhna padega.

// attributes = {
//     className: "element",
//     id:"first"
//     style:{
//        fontSize:"30px",
//        backgroundColor:"orange",
//        color:"white"
//     }
// }

// element = {
//     tag: "h1",
//     textContent:"Hello Coder Army",
//     className:"element",
//     id:"first"
// }
// function createElement(tag, attributes, children){
//     const element = document.createElement(tag);
//     element.textContent = children;

//     for(const key in attributes){
//         if(key === "style"){
//             Object.assign(element.style, attributes.style); //object.assing: eak object mai se dusre object mai sabhi key-values pair ko eak-eak kar k copy karta hai.
//         }
//         else{
//             element[key] = attributes[key];
//         }    
//     }

//     return element;
// };

// const element1 = createElement("h1", {className:"element", id:"first", style:{fontSize:"30px", backgroundColor:"orange", color:"white"}}, "Hello Coder Army");
// const element2 = createElement("h2", {className:"element", id:"second", style:{fontSize:"20px", backgroundColor:"pink", color:"blue"}}, "Strike is launched");

// const root = document.getElementById('root');
// root.append(element1);
// root.append(element2);

// abb humne full working eak function bana liya hai.



/* ════ partFour of day1 ════ */
// abb hum iss full working function ko react naam k object mai daal denge.

// const React = {
//     createElement: function(tag, attributes, children){
//         const element = document.createElement(tag);
//         element.textContent = children;

//         for(const key in attributes){
//             if(key === "style"){
//                 Object.assign(element.style, attributes.style); //object.assing: eak object mai se dusre object mai sabhi key-values pair ko eak-eak kar k copy karta hai.
//             }
//             else{
//                 element[key] = attributes[key];
//             }    
//         }

//         return element;
//     }
// }

// const element1 = React.createElement("h1", {className:"element", id:"first", style:{fontSize:"30px", backgroundColor:"orange", color:"white"}}, "Hello Coder Army");
// const element2 = React.createElement("h2", {className:"element", id:"second", style:{fontSize:"20px", backgroundColor:"pink", color:"blue"}}, "Strike is launched");

// const root = document.getElementById('root'); //why without this line code is run give output perfectly?
// root.append(element1);
// root.append(element2);



/* ════ partFive of day1 ════ */
// abb hum reactDOM k baare mai padhenge.

//  const React = {
//     createElement: function(tag, attributes, children){
//         const element = document.createElement(tag);
//         element.textContent = children;

//         for(const key in attributes){
//             if(key === "style"){
//                 Object.assign(element.style, attributes.style); //object.assing: eak object mai se dusre object mai sabhi key-values pair ko eak-eak kar k copy karta hai.
//             }
//             else{
//                 element[key] = attributes[key];
//             }    
//         }

//         return element;
//     }
// }

// const reactDOM = {
//     render: function(child, parent){
//         parent.append(child);
//     }
// }

// const element1 = React.createElement("h1", {className:"element", id:"first", style:{fontSize:"30px", backgroundColor:"orange", color:"white"}}, "Hello Coder Army");
// const element2 = React.createElement("h2", {className:"element", id:"second", style:{fontSize:"20px", backgroundColor:"pink", color:"blue"}}, "Strike is launched");

// const root = document.getElementById('root');
// reactDOM.render(element1, root);
// reactDOM.render(element2, root);



/* ════ partSix of day1 ════ */
// aab hum banayenge real react ka localy banayenge..........

// NOte:
// React's Job: The "what" - Its job is only to describe what the UI should look like. It doesn't create DOM elements. It creates lightweight JavaScript objects that act as blueprints.

// ReactDOM's Job: The "How" - This is the renderer. Its job is to take the blueprint from React and actually build the UI for a specific platform (in this case, a web browser's DOM).

// aab hum banayenge real react kaise kaam karta  hai usska prototype.
// React = {
//     createElement: function(type, props, child){       
//         return{
//             type: type,
//             props: {
//                 ...props,
//                 child: child
//             }
//         }
//     }
// }

// // const ReactElement = {   //ye object nicche wale function k parameter reactElement object mai kya kya present ussko samjh ne k liya likha hai.
// //     type: "h1",
// //     props: {
// //         type: type,
// //         props: {
// //            className: "element",
// //            id: "first",
// //            style: {fontSize:"30px", backgroundColor:"orange", color:"white"},
// //            child: "Hello Coder Army"    
// //         }
// //     }
// // } 

// const ReactDOM = {
//     render: function(reactElement, root){
//         root.innerHTML = ''; //yeh pehle se present element ko remove kar deta hai. agar hum is line ko nahi likhenge toh har baar naya element add hota jayega aur purana element bhi waha pe present rahega. isliye humne innerHTML = '' likha hai taki har baar naya element add karne se pehle purana element remove ho jaye.

//         const element = document.createElement(reactElement.type);

//         const {props} = reactElement;

//         for( const key in props){
//             if (key === "style"){
//                 Object.assign(element.style, props.style);
//             }
//             else if(key === 'child'){
//                 element.textContent = props[key];
//             }
//             else{
//                 element[key] = props[key];
//             }
//         }

//         root.append(element);
//     }
// }

// const element1 = React.createElement("h1", {className:"element", id:"first", style:{fontSize:"30px", backgroundColor:"orange", color:"white"}}, "Hello Coder Army");
// const element2 = React.createElement("h2", {className:"element", id:"second", style:{fontSize:"20px", backgroundColor:"pink", color:"blue"}}, "Strike is launched");

// console.log(element1);

// ReactDOM.render(element1, document.getElementById('root'));
// ReactDOM.render(element2, document.getElementById('root'));



/* ════ partSeven of day1 ════ */
// jab hame eak se jada element ko eak hi div mai daalna hai tab kaise dalenge usska liya updated react and reactdom function.

// React = {
//     createElement: function(type, props, ...children){       
//         return{
//             type: type,
//             props: {
//                 ...props,
//                 children: children
//             }
//         }
//     }
// }

// // const ReactElement = {   //ye object nicche wale function k parameter reactElement object mai kya kya present ussko samjh ne k liya likha hai.
// //     type: "h1",
// //     props: {
// //         type: type,
// //         props: {
// //            className: "element",
// //            id: "first",
// //            style: {fontSize:"30px", backgroundColor:"orange", color:"white"},
// //            child: "Hello Coder Army"    
// //         }
// //     }
// // } 

// const ReactDOM = {
//     render: function(reactElement, root){
//         root.innerHTML = ''; //yeh pehle se present element ko remove kar deta hai. agar hum is line ko nahi likhenge toh har baar naya element add hota jayega aur purana element bhi waha pe present rahega. isliye humne innerHTML = '' likha hai taki har baar naya element add karne se pehle purana element remove ho jaye.

//         const element = document.createElement(reactElement.type);

//         const {props} = reactElement;

//         for( const key in props){
//             if (key === "style"){
//                 Object.assign(element.style, props.style);
//             }
//             else if(key === 'children'){
//                 element.textContent = props[key];
//             }
//             else{
//                 element[key] = props[key];
//             }
//         }

//         root.append(element);
//     }
// }

// const element1 = React.createElement("h1", {className:"element", id:"first", style:{fontSize:"30px", backgroundColor:"orange", color:"white"}}, "Hello Coder Army");
// const element2 = React.createElement("h2", {className:"element", id:"second", style:{fontSize:"20px", backgroundColor:"pink", color:"blue"}}, "Strike is launched");

// const div = React.createElement('div', null, element1, element2, "Hello Coders");

// // console.log(div);

// // ReactDOM.render(div, document.getElementById('root')); //aissa pehele likhte the.

// Main container to render react elements
// const root = ReactDOM.createRoot(document.getElementById('root')); //ab aissa likhenge react 18 ke baad se.
// root.render(div);



/* ════ partEight of day1 ════ */
// partseven in not working for some reason. then we give partSeven to chatBot and it will give the proper working code for CUSTOM REACT and CUSTOM REACTDOM. SO here is the code for custom react and custom reactdom which is working properly without CDN links.

// const React = {
//     createElement: function(type, props, ...children) {  // Note the ...rest parameter
//         return {
//             type: type,
//             props: {
//                 ...props,
//                 children: children.length === 1 ? children[0] : children
//             }
//         }
//     }
// }

// const ReactDOM = {
//     // Fix: create a createRoot method that returns an object with render method
//     createRoot: function(container) {
//         return {
//             render: function(reactElement) {
//                 // Clear the container
//                 container.innerHTML = '';
                
//                 // Function to recursively create DOM elements
//                 function createElementFromReact(reactElement) {
//                     if (typeof reactElement === 'string') {
//                         return document.createTextNode(reactElement);
//                     }
                    
//                     const element = document.createElement(reactElement.type);
//                     const {props} = reactElement;
                    
//                     for(const key in props) {
//                         if(key === 'style') {
//                             Object.assign(element.style, props.style);
//                         }
//                         else if(key === 'children') {
//                             const children = props.children;
//                             if (Array.isArray(children)) {
//                                 children.forEach(child => {
//                                     if (child) {
//                                         element.appendChild(createElementFromReact(child));
//                                     }
//                                 });
//                             } else if (children) {
//                                 element.appendChild(createElementFromReact(children));
//                             }
//                         }
//                         else if (key !== 'children') {
//                             element[key] = props[key];
//                         }
//                     }
                    
//                     return element;
//                 }
                
//                 container.appendChild(createElementFromReact(reactElement));
//             }
//         }
//     }
// }

// const element1 = React.createElement("h1", {
//     className: "element",
//     id: "first",
//     style: {fontSize: "30px", backgroundColor: "orange", color: "white"}
// }, "Hello Coder Army");

// const element2 = React.createElement('h2', {
//     className: "element",
//     id: "second",
//     style: {fontSize: "20px", backgroundColor: "pink", color: "green"}
// }, "Strike is launched");

// const div = React.createElement('div', null, element1, element2, "Hello Coders");

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(div);



/* ════ partNine of day1 ════ */
// it is totaly depend on cdn link of react and reactdom. without cdn link of react and reactdom it will not work. because we are using React.createElement and ReactDOM.createRoot function in our code. if we remove cdn link of react and reactdom then it will give error that React is not defined and ReactDOM is not defined. because these functions are defined in react and reactdom library. so without these libraries our code will not work.

// const element1 = React.createElement("h1", {
//     className: "element", 
//     id: "first", 
//     style: {fontSize: "30px", backgroundColor: "orange", color: "white"}
// }, "Hello Coder Army");

// const element2 = React.createElement('h2', {
//     className: "element", 
//     id: "second", 
//     style: {fontSize: "20px", backgroundColor: "pink", color: "green"}
// }, "Strike is launched");

// const div = React.createElement('div', null, element1, element2);

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(div);
