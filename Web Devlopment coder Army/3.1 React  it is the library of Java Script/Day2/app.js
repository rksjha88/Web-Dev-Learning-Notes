/* ════ partOne of day2 ════ */
// const element = React.createElement('h1', {id: 'title'}, "Hello Coder Army");

// const element2 = React.createElement('div', null, 
//     React.createElement('h1', null, "Hello Coder Army"),
//     React.createElement('h2', null, "hi"));

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element2);



/* ════ partTwo of day2 ════ */
// JSX --> JavaScript XML: look like HTML but it is not HTML, it is JavaScript. It is a syntax extension of JavaScript. It is used to describe the UI of the application. It is not mandatory to use JSX in React, but it is recommended to use it because it makes the code more readable and easier to write.

//JSX --> React.createElement() --> JavaScript Object --> Real DOM (HTML element)
//   babel                     React                 React DOM

// kuch aisse:
//  <h1 id="title">Hello Coder Army</h1> --> React.createElement('h1',{id:'title'},"Hello Coder Army") --> {type:"h1", props:{id:"title", children:"Hello Coder Army"}} --> <h1 id="title">Hello Coder Army</h1> 

// Run kar k check karne wala code:
// const element = <h1 id= "title">Hello Coder Army</h1>;
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);
// ye hamara JSX code hai, isko babel convert karega JavaScript me, aur phir ReactDOM usko real DOM me convert karega.

// babel ka kaam: element = <h1 id= "title">Hello Coder Army</h1> issko element = React.createElement('h1', {id: 'title'}, "Hello Coder Army") me convert karna hota hai. that's why hamne script tag me type="text/babel" likha hai, taki babel ko pata chale ki isme JSX code hai, aur usko JavaScript me convert karna hai.

// formal defination => Babel is a JavaScript compiler that converts JSX into JavaScript. It is used to convert modern JavaScript code into a version that is compatible with older browsers. It is also used to convert JSX into JavaScript.



/* ════ partThree of day2 ════ */
// ye hamara JSX code hai, isko babel convert karega JavaScript me, aur phir ReactDOM usko real DOM me convert karega.
// proof: yeha pe class dene k liya "class" keyword ka use nahi kar sakte, kyuki "class" JavaScipt ka reseved keyword hai, isliye hame "className" ka use karna padta hai.
// const element = <h1 id= "title" className="title">Hello Coder Army</h1>;

// Run kar k check karne wala code:
// const element2 = (
//     <div>
//         <h1>Hello Coders</h1>
//         <h2>Welcome to real world</h2>
//     </div>
// );
// element2 ka code semicolon k ander likhna good habbit mana jata hai, taki code zyada readable ho, aur error kam aaye.
// and iise ko react ka element bolte hai.

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element2);



/* ════ partFour of day2 ════ */
// React Component

// function App(){

//     return(
//         <h1>Hello Coders.</h1>
//     );
// }

// const a = <App/>;

// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(App());

// root.render(<App/>); // this is the correct way to render a component.

// root.render(a); // this is also correct, but it is not recommended to use a variable to store the component, because it can lead to confusion. It is better to directly render the component using JSX syntax.



/* ════ partFive of day2 ════ */
// iss react component k function k ander arguments pass kar sakte hai? chalo dekh te hai.

// function App(name){

//     return(
//         <h1>Hello Coder {name}.</h1>
//            // iss curly brashes k ander hum javaScript ka koi bhi element code likh sakte hai, aur uska output hume mil jayega. isko expression bolte hai.
//            // text/element: Javascript ka expression aap iske andar likh sakte hain
//            // Number, string, true false, null, undefined, array, object

//            // Number, string, array
//            // true false null undefined (render honge lekin kuch display nahi hoga)
//            // Object: Error
//     );
// }

// const a = App("Ambrishji");
// // const a = <App/>;

// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(a);


// run kar k check karne wala code:
// const isloggedIn = true;
// const element = <h1>Hello Coder{isloggedIn ? <h2>logged In</h2> : <h2>Kindly sign in</h2>}</h1>

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);


// run kar k check karne wala code:
// const courses = ["HTML", "CSS", "JavaScript", "React"];
// // [<li>HTML</li> , <li>CSS</li> , <li>JavaScript</li> , <li>React</li>] hame isse aiise mai convert karna hai, toh hum map function ka use kar sakte hai.
// const element = (
//     <ul>
//         {courses.map((course) => <li>{course}</li>)}; {/* course k jagah kuch bhi likh sakte hai, jaise item, element, etc. yeh bus ek parameter hai, jisme courses array ke har element ka value aayega, aur usko hum li tag ke andar display karenge. */}
//     </ul>
// );

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);



// eak doubt aane per chat bot se pucha toh result genuine laga toh note kar liya.
// How to Pass Props (Arguments) to <App />:
// 1. Define the component to accept props: Modify your App function to take a props parameter (or destructure specific props).

// 2. Pass props in JSX: Use attributes in the <App /> tag, like <App propName="value" />.

// Example:
// Updated App component to accept props
// function App(props) {  // Or destructure: function App({ message, name }) {
//     return (
//         <h1>{props.message} {props.name}!</h1>  // Access props inside
//     );
// }

// // In your render call:
// // Updated App component to accept props
// function App(props) {  // Or destructure: function App({ message, name }) {
//     return (
//         <h1>{props.message} {props.name}!</h1>  // Access props inside
//     );
// }

// // In your render call:
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(<App message="Hello" name="Coders" />);  // Passing props as arguments



/* ════ partSix of day2 ════ */
// how to pass props(arguments) to <App />:

// run kar k check karne wala code:
// function App(props){
//     return(
//         <h1>Hello coder {props.name} {props.age} </h1>
//     )
// };

// //const props = {  //yeh code props k ander kya value assign hoga wo samjhne k liye hai, jab hum <App name="Rohit" age={30} /> likhenge toh props k ander yeh value assign hogi
// //     name:"Rohit",
// //     age:30
// // }

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(<App name="Rohit" age={30} />);  


// run kar k check karne wala code:
// const ab = {backgroundColor:"orange", color:"white"}
// // const element = <h1 id="title" className="first" style={{backgroundColor:"orange", color:"white"}}>Hello Coder Army</h1>

// const element = <h1 id="title" className="first" style={ab}>Hello Coder Army</h1> //sidha ab variable k andar style object ko store kar diya, aur usko style attribute me use kar diya. isse code zyada clean aur readable ho jata hai.

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);



/* ════ partSeven of day2 ════ */
// mini project: Indian Election Commission Website
function Header({name}){

    return (
        <h1>{name} Welcome to Indian Election Commission Website</h1>
    )
}

// const props = {
//     name:"Rohit"
// }

// const {name} = props;

function Main({user}){

    return (
        <>
        <h2>Hi {user.name}</h2>
        <h3>{user.age>18? "You are eligible for vote": "You are not eligible for vote"}</h3>
        <p>Your city is {user.city}</p>
        </>
        
    )
}

function Footer(){

    return (
        <h3>Thanks for visiting our website</h3>
    )
}

// function Card(){

// }


function App(){

    return (
        <>
       <Header name="Rohit"></Header>
       <Main user={{name:"Rohit",age:30,city:"Kotdwar"}}></Main>
       <Footer />
       </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App/>);