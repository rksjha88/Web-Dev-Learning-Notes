// const userFunction = {
//     sayHi: function(){
//         console.log(`Hi I'm ${this.name}`)
//     } 
// }

// const user1 = Object.create(userFunction);
// user1.name = "Amit";
// user1.age = 20;

// const user2 = Object.create(userFunction);
// user2.name = "Suraj";
// user2.age = 29;

// user1.sayHi();

// function User(name, score){
//     this.name = name;
//     this.score = score;
// }

// User.prototype.sayHi = function(){
//     console.log(`HI, I'm ${this.name}`)
// }

// User.prototype.increaseScore = function(){
//     this.score++;
// }

// const user1 = new User("Amit", 100)
// const user2 = new User("Suraj", 133)

// user1.sayHi();
// user2.increaseScore();
// console.log(user2.score);



class User{
    constructor (name, score){
        this.name = name;
        this.score = score;
    }

    sayHi(){
        console.log(`Hi I'm ${this.name}`)
    }

    increaseScore(){
        this.score++;
    }
}

const user1 = new User("Amit", 100);
const user2 = new User("Suraj", 234);

user1.sayHi();
console.log(user2.score);
user2.increaseScore();
console.log(user2.score);


console.log(user1.hasOwnProperty('sayHi')); // false

console.log(user1.__proto__.hasOwnProperty('sayHi')); // true

// console.log(user1.prototype.hasOwnProperty('sayHi')); it is giving error.

console.log(User.prototype.hasOwnProperty('sayHi')); // true


console.log(Object.getPrototypeOf(user1) === User.prototype); //true.

