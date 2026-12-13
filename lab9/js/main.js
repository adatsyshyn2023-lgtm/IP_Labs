// Завдання 1
console.log(a); // undefined (var піднімається нагору без значення)
var a = 10;

// console.log(b); // ReferenceError: не можна звертатися до let до оголошення
let b = 20;

// console.log(c); // ReferenceError: не можна звертатися до const до оголошення
const c = 30;

// Завдання 2
function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }
    console.log(x); // 5 (var має функціональну область видимості)
    // console.log(y); // ReferenceError (let видно лише в межах if)
    // console.log(z); // ReferenceError (const видно лише в межах if)
}
testScope();

// Завдання 3
console.log(5 + "5"); // "55" (число стало рядком, конкатенація)
console.log("5" - 2); // 3 (рядок перетворився на число)
console.log(true + false); // 1 (true = 1, false = 0)
console.log(null + 1); // 1 (null приводиться до 0)
console.log(undefined + 1); // NaN (undefined не є числом)
console.log(0 == false); // true (нестроге порівняння з приведенням типів)
console.log(0 === false); // false (строге порівняння, різні типи)

// Завдання 4
const person = {
    name: "John",
    age: 30
};
person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" } (поля об'єкта змінюються)

// person = { name: "Alice", age: 25 }; // TypeError: не можна переприсвоїти const

Object.freeze(person);
person.age = 50; // зміна ігнорується
console.log(person); // age залишився 31

// Завдання 5
function checkType(value) {
    return typeof value;
}

console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"
