// localStorage is a key value pair where keys are unique
// localStorage is binded to port number
let currentTheme = localStorage.getItem("theme");
if(currentTheme === "dark")
{
        document.body.classList.toggle("light-theme")
        document.body.classList.toggle("dark-theme")
        btn.textContent ="Enable Light Theme"
}
let btn = document.querySelector("#btn");

btn.addEventListener("click",()=>{
        document.body.classList.toggle("light-theme")
        document.body.classList.toggle("dark-theme")
        let btnContent = btn.textContent;
        if(btn.textContent === "Enable Dark Theme")
        {
            localStorage.setItem("theme","dark")
            btnContent ="Enable Light Theme"
        }
        else{
            localStorage.setItem("theme","light")
            btnContent ="Enable Dark Theme"
        }
        btn.textContent = btnContent;

})