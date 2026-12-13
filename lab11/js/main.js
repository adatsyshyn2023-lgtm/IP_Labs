// Завдання 1: Максимум з двох чисел
function findMax(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}
console.log("Максимум (10, 25):", findMax(10, 25));

// Завдання 2: Функціональний вираз віднімання
const subtract = function(a, b) {
    return a - b;
};
console.log("Віднімання (15 - 7):", subtract(15, 7));

// Завдання 3: Стрілкова функція квадратного кореня
const sqrt = (n) => Math.sqrt(n);
console.log("Корінь з 16:", sqrt(16));

// Завдання 4: Рекурсивна сума геометричної прогресії
function geometricProgression(n, a, r) {
    if (n === 1) {
        return a;
    }
    return a + geometricProgression(n - 1, a * r, r);
}
console.log("Геометрична прогресія (n=4, a=2, r=3):", geometricProgression(4, 2, 3));

// Завдання 5: Замикання-дільник
function createDivider(divisor) {
    return function(number) {
        return number / divisor;
    };
}
const divideByTwo = createDivider(2);
console.log("20 / 2 =", divideByTwo(20));

// Завдання 6*: Колбек для Set
function processSet(set, callback) {
    for (let value of set) {
        callback(value);
    }
}
const numbersSet = new Set([5, 10, 15]);
processSet(numbersSet, function(x) {
    console.log("Елемент + 1:", x + 1);
});
