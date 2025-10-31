let arr = [17, 74, 27, 48, 54, 62]; 
let sum = 0;
let count = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    sum += arr[i];
    count++;
  }
}

let average = count > 0 ? sum / count : 0;
console.log("Среднее арифметическое всех чётных чисел:", average);
