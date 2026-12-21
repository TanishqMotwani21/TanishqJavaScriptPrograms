// write a function to calculate square of a given number
function square()
{
    let num = +prompt("Enter  a Number ");
    alert("Square of Number is "+(num*num));
}
// let square = function(num){
//      let num = +prompt("Enter  a Number ");
//    alert("Square of Number is "+(num*num));
// }
// square(5);
// let square = function(){
//      let num = +prompt("Enter  a Number ");
//    alert("Square of Number is "+(num*num));
// }
// ;(function (){
//     console.log("hi")
// })();
// // semicolon in iife is very important start and end the iife function with ";"
// let squareArrow = (num) => num*num
// console.log(squareArrow(6));

let helloworld = function(){
    console.log('hello world');
}

function foo(callback)
{
    callback();
}

foo(helloworld);
//callback is passing function as parameter to another function

// let btn = document.querySelector('#btn');
// btn.addEventListener('click',()=>alert("Button is clicked "))
function clicked()
{
    alert("Button is clicked ");
}
function clickreset()
{
    alert('reset button is clicked ');
}
let btn = document.querySelector('#btn');
btn.addEventListener('click',clicked);
let btn2 = document.querySelector("#btn2");
btn2.addEventListener('reset',clickreset);