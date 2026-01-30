// 3) Gym
let numberOfMonths = prompt("Enter number of months for gym subscription:");
let personalTraining = confirm(
  "Do you want personal training ? (OK for Yes, Cancel for No)"
);

let monthlySubscription = 350 * numberOfMonths;

if (numberOfMonths >= 6 && numberOfMonths < 12) {
  monthlySubscription = monthlySubscription - (monthlySubscription * 10) / 100;
}

if (numberOfMonths >= 12) {
  monthlySubscription = monthlySubscription - (monthlySubscription * 15) / 100;
}

if (personalTraining == true) {
  monthlySubscription = monthlySubscription + 200;
}

let vat = (monthlySubscription * 14) / 100;

monthlySubscription = monthlySubscription + vat;

console.log(`final price is : ` + monthlySubscription);