let btn = document.querySelector("#btn");
let img = document.querySelector("#image")
btn.addEventListener("click",()=>{
    img.setAttribute("src","bulbon.png")
   
    let btnContent = btn.textContent;
   if(btnContent === "Bulb On"){
    img.setAttribute("src","bulbon.png")
    btnContent = "Bulb Off";
   }
   else
   {
        img.setAttribute("src","bulboff.png")
    btnContent = "Bulb On";
   }
   btn.textContent =btnContent;
})