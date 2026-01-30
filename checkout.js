// 4) simple checkout

let itemPrice = prompt("Enter the item price:");
let quantity = prompt("Enter the quantity:");
let coponCode = prompt("Enter the coupon by numbers like 10 , 20 , 30 , etc:");

let totalPrice = itemPrice * quantity;

if (totalPrice < 1000) {
  totalPrice = totalPrice + 60;
}

if (coponCode) {
  totalPrice = totalPrice - (totalPrice * coponCode) / 100;
}

let vat = (totalPrice * 14) / 100;
totalPrice = totalPrice + vat;

console.log("price : " + totalPrice);