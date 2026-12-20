function findMax(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}
console.log("Максимум (10, 25):", findMax(10, 25));

const subtract = function(a, b) {
    return a - b;
};
console.log("Віднімання (15 - 7):", subtract(15, 7));

const sqrt = (n) => Math.sqrt(n);
console.log("Корінь з 16:", sqrt(16));

function geometricProgression(n, a, r) {
    if (n === 0) {
        return 0;
    }
    if (n === 1) {
        return a;
    }
    return a + geometricProgression(n - 1, a * r, r);
}
console.log("Геометрична прогресія (n=4, a=2, r=3):", geometricProgression(4, 2, 3));

function createDivider(divisor) {
    return function(number) {
        return number / divisor;
    };
}
const divideByTwo = createDivider(2);
console.log("20 / 2 =", divideByTwo(20));

function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}
const numbersSet = new Set([5, 10, 15]);
processSet(numbersSet, function(x) {
    console.log("Елемент + 1:", x + 1);
});
