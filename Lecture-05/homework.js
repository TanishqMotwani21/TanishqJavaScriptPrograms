let input = document.querySelector("#display")
let para = document.querySelector("#para")
function Display()
{
    para.textContent=input.value;
}
input.addEventListener('input',Display)