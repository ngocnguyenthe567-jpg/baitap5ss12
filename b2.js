let n = Number(prompt("Nhập số nguyên dương:"));
let result = 1;

for (let i = 1; i <= n; i++) {
  result *= i;
}

console.log(`${n}! = ${result}`);
