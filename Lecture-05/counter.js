let increment = document.querySelector("#increment");
let decrement = document.querySelector("#decrement");
let reset = document.querySelector("#Reset");
let para = document.querySelector("#para");
let count = +para.textContent;

increment.addEventListener("click",()=>{
    count++
    para.textContent = count
})
decrement.addEventListener("click",()=>{
    count--;
    if(count<0)count = 0
    para.textContent = count
})
reset.addEventListener("click",()=>{
    count=0
    para.textContent = count
})