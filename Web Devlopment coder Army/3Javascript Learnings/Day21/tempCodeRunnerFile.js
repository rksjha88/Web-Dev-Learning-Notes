
// toh hame isse class and cunstructor k through karenge.
class Person{
    cunstructor (name, age){
        this.name = name;
        this.age = age;
    }

    sayHi(){
        console.log(`Hi ${this.name}`)
    }
}

const person1 = new Person("Rohit", 20);

console.log(person1.name);
console.log(person1.age);
console.log(person1