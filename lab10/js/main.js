// Завдання 1: Матриця n*n з 1 та 0
let n = Number(prompt("Завдання 1. Введіть розмір матриці n:"));

for (let i = 0; i < n; i++) {
    let line = "";
    for (let j = 0; j < n; j++) {
        if ((i + j) % 2 === 0) {
            line += "1 ";
        } else {
            line += "0 ";
        }
    }
    console.log(line);
}

// Завдання 2: Геометрична прогресія
let a = Number(prompt("Завдання 2. Введіть перший елемент a:"));
let r = Number(prompt("Введіть співвідношення r:"));
let k = Number(prompt("Введіть кількість членів n:"));

let sum = 0;
let rowText = "";

for (let i = 0; i < k; i++) {
    let elem = a * Math.pow(r, i);
    sum += elem;
    rowText += elem;
    if (i < k - 1) {
        rowText += " + ";
    }
}
console.log("Ряд: " + rowText);
console.log("Сума S = " + sum);

// Завдання 3: Калькулятор у while(true)
while (true) {
    let op = prompt("Введіть операцію (+, -, *, /, %) або 'end' для виходу:");
    if (op === "end") {
        alert("Роботу завершено.");
        break;
    }

    let num1 = Number(prompt("Введіть перше число:"));
    let num2 = Number(prompt("Введіть друге число:"));
    let result;

    switch (op) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num1 / num2;
            break;
        case "%":
            result = num1 % num2;
            break;
        default:
            alert("Невідома операція!");
            continue;
    }
    alert("Результат: " + result);
    console.log(num1 + " " + op + " " + num2 + " = " + result);
}
