let btnPound = document.querySelector("#btnpound");
let btnDollar = document.querySelector("#btndollar");

let poundSection = document.querySelector("#pound-section");
let dollarSection = document.querySelector("#dollar-section");

let submitP= document.querySelector("#submit-pound");
let submitD = document.querySelector("#submit-dollar");
let disp = document.querySelector("#result");


btnPound.addEventListener("click", () => {
    poundSection.classList.remove("hidden");
    dollarSection.classList.add("hidden");
    disp.textContent = "";
   submitP.addEventListener("click", () => {
    let amount = +(document.querySelector("#amtp").value);
        disp.textContent = amount * 100;
    });
});


btnDollar.addEventListener("click", () => {
    dollarSection.classList.remove("hidden");
    poundSection.classList.add("hidden");
    disp.textContent = "";
    submitD.addEventListener("click", () => {
    let amount = +(document.querySelector("#amtd").value);
        disp.textContent = amount * 90;
    });
});

