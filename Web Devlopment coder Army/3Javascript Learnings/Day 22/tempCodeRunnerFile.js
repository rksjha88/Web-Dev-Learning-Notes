const user = {
    name: "Rohit",
    age: 30,
    greet: function(){
        console.log(this);
        console.log(this.name);
    }
}
const user2 = {
    name: "Mohit",
}
user2.greet = user.greet;
user2.greet();