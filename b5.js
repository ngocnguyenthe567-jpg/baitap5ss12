let money = Number(prompt("Số tiền gửi ban đầu:"));
let months = Number(prompt("Số tháng gửi:"));
let rate = Number(prompt("Lãi suất mỗi tháng (%):"));

for (let i = 1; i <= months; i++) {
  money += money * (rate / 100);
}

console.log("Số tiền nhận được sau " + months + " tháng là:", money);
