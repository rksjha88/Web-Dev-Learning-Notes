e.log("hello world start");
fetch("https://api.github.com/users")
.then((response)=>{
    return response.json();
})
.then((response)=>{
    console.log(response);
})
console.log("hello world end");