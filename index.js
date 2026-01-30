//  5) elcricity bill

let kWh = prompt("Enter the number of kWh used:");
let optionalService = confirm("Do you want to include the optional service for an additional 5 EGP?");
let bill = 0;
if (kWh > 100) {
  bill = 100 * 0.75 + (kWh - 100) * 1.2;
}

if(kWh <= 100){
  bill = kWh * 0.75;
}

if(optionalService == true){
  bill = bill + 5;
}

let vat = bill * 14/100;

bill = bill + vat;

console.log("Your total electricity bill is: " + bill + " EGP");


