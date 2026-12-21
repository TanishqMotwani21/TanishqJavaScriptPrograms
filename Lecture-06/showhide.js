let btn = document.querySelector("#btn");
let para = document .querySelector("#para");
let img = document.querySelector("#image");
btn.addEventListener("click",()=>{
     let btnContent = btn.textContent;
   if(btnContent === "View"){
    img.setAttribute("src","bulbon.png")
    para.style.display = "block";
    btnContent = "hide";
   }
   else
   {
     img.setAttribute("src","")
         para.style.display = "none";
    btnContent = "View";
   }
   btn.textContent =btnContent;
}) 