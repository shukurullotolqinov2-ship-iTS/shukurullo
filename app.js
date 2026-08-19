// 1-topshiriq

let border = 20;
let pairSum = 0;
let oddSum = 0;
for (let i = 1; i <= border; i++) {
  if (i % 2 === 0) {
    pairSum += i;
  } else {
    oddSum += i;
  }
}
console.log("Juft sonlar yeg'indisi:", pairSum);
console.log("Toq sonlar yig'indisi:", oddSum);

// 2-topshirq
let max = 30;
for (let i = 1; i <= max; i++) {
  if (i % 3 === 0 && i % 4 === 0) {
    console.log("Super");
  } else if (i % 3 === 0) {
    console.log("Uch");
  } else if (i % 4 === 0) {
    console.log("To'rt");
  } else {
    console.log(i);
  }
}

// 3-topshiriq

let side = 4;
for (let i = 1; i <= side; i++) {
  let row = "";
  for (let j = 1; j <= side; j++) {
    row += "*";
  }
  console.log(row);
}

// 4-topshiriq

let days = 14;
let allStep = 0;
for (let kun = 1; kun <= days; kun++) {
  allStep += kun * 1000;
  if (kun % 5 === 0) {
    console.log(`${kun} - kuni jami: ${allStep} qadam`);
  }
}
let Average = allStep / days;
console.log(`Kunlik o'rtacha qadam: ${Average} ta`);

// 5-topshirq

let Number = 9;
for (let i = 1; i <= 10; i++) {
  console.log(Number + "x" + i + "=" + Number * i);
}

// 6-topshirq

let Number1 = 7;
let product = 1;
for (let i = 1; i <= Number1; i++) {
  product *= i;
}
console.log(`${Number1} ning faktioral: ${product}`);

// 7-topshiriq

let max1 = 30;
let sanoq = 0;
let yigindi = 0;
for (i = 1; i <= max; i++) {
  if (i % 3 === 0) {
    sanoq++;
    yigindi += i;
  }
}
console.log(`3 ga bolinadigan sonlar: ${sanoq} ta`);
console.log(`Ularning yig'indisi: ${yigindi}`);

// 8-topshiriq

let hegih = 5;
for (let i = hegih; i >= 1; i--) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "*";
  }
  console.log(row);
}

// 9-topshirq

let days1 = 7;
let totalCost = 0;
for (let kun1 = 1; kun1 <= days1; kun1++) {
  let kunlikXarajat = kun1 * 5000;
  totalCost += kunlikXarajat;
  if (totalCost >50000){
    console.log(`Ogohlantirish: ${kun1}-kuni limitdan oshdingiz!`)
  }

}
console.log(`Haftalik jami xarajat: ${totalCost}so'm`)

// 10-topshirq

let cheagara = 20;
for (i = 1; i<=cheagara; i++){
  if (i%2===0 && i%5===0){
    console.log("BizzSizz")
  }else if(i%2===0){
    console.log("Bizz")
  }else if (i%5===0){
    console.log("Sizz")
  }else{
    console.log(i)
  }
}