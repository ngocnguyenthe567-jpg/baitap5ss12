let f1 = 0;
let f2 = 1;

console.log(f1);
console.log(f2);

for (let i = 3; i <= 20; i++) {
  let next = f1 + f2;
  console.log(next);
  f1 = f2;
  f2 = next;
}
