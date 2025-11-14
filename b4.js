let height = 5;
let width = 12;

for (let i = 1; i <= height; i++) {
  let line = "";
  
  for (let j = 1; j <= width; j++) {
    if (i === 1 || i === height || j === 1 || j === width) {
      line += "*";
    } else {
      line += " ";
    }
  }

  console.log(line);
}
