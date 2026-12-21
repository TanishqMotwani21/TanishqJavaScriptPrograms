const boardEl = document.getElementById("board");
const movesEl = document.getElementById("moves");
const timeEl = document.getElementById("time");
const newgamebtn = document.getElementById("new-game");

let board = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0];
let moves = 0;
let seconds = 0;
let timer  = null;

function drawboard()
{
    boardEl.innerHTML = "";
    board.forEach((num,index)=>{
       const tile = document.createElement("div");
        tile.classList.add("tile");
        if(num===0)
        {
            tile.classList.add("empty");
        }
        else{
            tile.textContent = num;
            if(num === index+1)
            {
                tile.classList.add("correct")
            }
            tile.onclick = ()=>moveTile(index);
        }
        boardEl.appendChild(tile);
    })

}


function canMove(clickedIndex,emptyIndex)
{
   if (
    Math.abs(clickedIndex - emptyIndex) === 4 ||
    (Math.abs(clickedIndex - emptyIndex) === 1 && Math.floor(clickedIndex / 4) === Math.floor(emptyIndex / 4))
    )
    {
        return true
    }
    return false;
}

function moveTile(index)
{
    let emptyIndex = board.indexOf(0);
    if(canMove(index,emptyIndex))
    {
        board[emptyIndex] = board[index];
        board[index] = 0;
        moves++;
        movesEl.textContent = moves;
        drawboard();
        if (board.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0")
        {
            clearInterval(timer);
            alert("Congratulations! You solved it!");
        }
    }
}

function startGame()
{
    board = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];
moves = 0;
seconds = 0;
movesEl.textContent = 0;
timeEl.textContent = "0s";
clearInterval(timer);
     timer = setInterval(() => {
  seconds++;
  timeEl.textContent = seconds + "s";
}, 1000);
    for(let i = 0 ;i<150;i++)
    {
        let rand = Math.floor(Math.random()*16)
        let emptyIndex =board.indexOf(0);
        if(canMove(rand,emptyIndex))
            {
                board[emptyIndex] = board[rand];
                board[rand] = 0;
            }
        }
    drawboard();
}
newgamebtn.onclick = startGame;
startGame();