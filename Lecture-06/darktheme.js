let btn = document.querySelector("#btn");
btn.addEventListener("click",()=>{
    // METHOD 1
    // document.body.style.backgroundColor = "black";
    // document.body.style.color="white";
    // METHOD 2
    // document.body.setAttribute("class","dark-theme");
    // METHOD 3
        // document.body.classList.remove("abc");
        // document.body.classList.add("dark-theme");
    // for toggle
    // document.body.classList.contains()
    // toggle(): if present , remove it else add it 
    document.body.classList.toggle('light-theme');
    document.body.classList.toggle('dark-theme');

   let btnContent = btn.textContent;
   if(btnContent === "Enable Dark Theme"){
    btnContent = "Enable Light Theme";
   }
   else
   {
    btnContent = "Enable Dark Theme";
   }
   btn.textContent =btnContent;
});
