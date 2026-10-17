console.log('hello world')
console.error('hello world')
console.warn('HELLO WORLD')
alert("Hello")

let x ="1"
console.log(x)
console.log(typeof(x))

let y = 1
console.log(y)
console.log(typeof(y))

// checks only values
console.log(x==y) //true

// checks values as well as datatypes = strict type checking
console.log(x===y) //false

let a = [1,2,3,4]
console.log(a)
console.log(typeof(a)) // object
// array is an object with indices beings its keys


let num = prompt("Enter a Number")
console.log(num)
console.log(typeof(num))
let num2 = +num
let num3 = parseInt(num)
let num4 = Number(num)
// to check that it is 
if(num3 %2 === 0){
    alert("It is a even number")
}
else{
    alert("It is a odd number")
}
let flag = 0;
for(let i = 2;i<num3/2;i++){
    if(num3%i===0){
        flag=1
        break
    }
}
if(flag === 1){
    alert("it is non prime number")
}
else{
    alert("it is a prime number")
}

let ip = prompt("Enter a Number")
ip  = +ip
console.log("After Conversion "+ip)
while(isNaN(ip)){
    ip = +prompt("Enter a Valid Number");
}
console.log("After Conversion "+ip)
// take input from user and 
let input=[]

for(let i =0;i<5;i++){
    let num6 = +prompt("enter a number for array")
    if(isNaN(num6)){
         num6 = +prompt("Enter a Valid Number");
    }
        // input[i]=num6
        input.push(num6)
}
console.log(input)
let sum = 0
for(let i = 0;i<5;i++){
    sum = sum +input[i]
}
console.log(sum)
/**
 * Write a program in JavaScript that
1. Takes input of 5 subject marks from the user, use an array to store the marks
2. Calculates the total and percentage using switch structure
3. Write a function to display the grade based on the percentage:
o ≥ 90 → Grade A
o ≥ 75 and < 90 → Grade B o ≥ 50 and < 75 → Grade C
 
o < 50 → Fail
4. Print the result using alert or console.log.

 */

let marks = [];

for (let i = 0; i < 5; i++) {
    let num6 = +prompt("Enter marks for subject " + (i + 1));

    if (isNaN(num6) || num6 < 0 || num6 > 100) {
        alert("Enter valid marks between 0 and 100");
        i--;
        continue;
    }

    marks.push(num6);
}

let summarks = 0;

for (let i = 0; i < 5; i++) {
    summarks = summarks + marks[i];
}

let percentage = summarks / 5;

console.log("Percentage: " + percentage);


let marks = [];
let num7 = 0;

for (let i = 0; i < 5; i++) {
    let num6 = +prompt("Enter marks for array");

    if (isNaN(num6) || num6 < 0 || num6 > 100) {
        alert("Enter a valid number");
        i--;
        continue;
    }

    marks.push(num6);
}

let summarks = 0;

for (let i = 0; i < 5; i++) {
    summarks = summarks + marks[i];
}

let percentage = summarks / 5;

console.log(percentage);

switch (true) {
    case percentage >= 90:
        alert("Grade A");
        break;

    case percentage >= 75:
        alert("Grade B");
        break;

    case percentage >= 50:
        alert("Grade C");
        break;

    case percentage < 50:
        alert("Fail");
        break;

    default:
        break;
}



