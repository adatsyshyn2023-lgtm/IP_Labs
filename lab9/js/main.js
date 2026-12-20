console.log(a); // undefined
var a = 10;


let b = 20;

const c = 30;

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }
    console.log(x); // 5

}
testScope();

console.log(5 + "5"); // "55"
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false

const person = {
    name: "John",
    age: 30
};
person.age = 31;
person.city = "New York";
console.log(person);

Object.freeze(person);
person.age = 50;
console.log(person);
// person = { name: "Alice", age: 25 }; // TypeError

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));
console.log(checkType("Hello"));
console.log(checkType(null));
