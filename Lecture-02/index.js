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




