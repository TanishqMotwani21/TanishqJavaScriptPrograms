/* tasks
    1. create form in html, also create 3 moulds for guesses, answer, and status
2. Generate random number
& maintain count = 0
3. fetch input in js
4. comparison logic
A. ip<random number => TOO LOW (set answer WRONG (red))
B. ip>random number => TOO HIGH (set answer WRONG (red))
C. ip==random number => CONGRATULATIONS (green) (Enable reset (submit none and reset block))
5. create 2 buttons - Submit & Reset(none initially)
6. input list display
7. on reset, reinitialize count & list & randomnumber
8. on submit, check the number and clear the input and focus*/

// 1 fetch input in js
let ip = document.querySelector("#ip");
let lastGuesses = document.querySelector("#last-guesses");
let ans = document.querySelector("#ans");
let statu = document.querySelector("#status");
let submitButton = document.querySelector("#submit-btn");
let resetButton = document.querySelector("#reset-btn");

//2 generate random no
let randomNumber = Math.ceil(Math.random()*100);
console.log(randomNumber)
// initialize count
let count  = 0;

// 3. on clicking of submit ,fetch the input in js
submitButton.addEventListener("click",checkGuess)

let win = false;
// 4. comparison logic
function checkGuess()
{
    let value = ip.value;
    if(isNaN(value) ){
        alert("Enter Valid Number");
        checkGuess();
    }
    if(value<randomNumber)
    {
        statu.textContent = "TOO LOW"
        ans.textContent = "WRONG!"
        ans.setAttribute("class","bg-danger");
    }
    else if(value>randomNumber)
    {
        statu.textContent = "TOO HIGH"
        ans.textContent = "WRONG!"
        ans.setAttribute("class","bg-danger");
    }
    else
    {
        statu.textContent = ""
        ans.textContent = "CONRATULATIONS!"
        ans.setAttribute("class","bg-success");
        win = true;
        gameOver();
    }
    lastGuesses.textContent += ` ${value}`
    statu.style.display = "block"
    ans.style.display = "block"
    lastGuesses.style.display = "block"

    ip.value = "";
    ip.focus(); 
    count++;
    if(count == 10 && !win)
    {
          statu.textContent = ""
        ans.textContent = "GAME OVER !!!"
        ans.setAttribute("class","bg-danger");
        gameOver();
    }
}

function gameOver()
{
    ip.setAttribute("disabled",true);
    submitButton.style.display = "none";
    resetButton.style.display = "block";
}

function resetGame()
{
    count = 0;
    randomNumber = Math.ceil(Math.random()*100);
    console.log(randomNumber)
    ip.removeAttribute("disabled");
    win  = false;
    ans.textContent = ""
    statu.textContent = ""
    lastGuesses.textContent = ""
    submitButton.style.display = 'block'
    resetButton.style.display = "none";
    hide();
}
 
function hide()
{
    ans.style.display = "none"
    statu.style.display = "none"
    lastGuesses.style.display = "none"
}
resetButton.addEventListener('click',resetGame);

// let and const are blocked scoped value only diff is let can be changed and const cannot

ip.addEventListener("keydown",(event=>{
        if(event.keyCode === 13)
        {
            event.preventDefault();
            console.log(event.key)
            console.log(event.keyCode)
            checkGuess();
        }
}))