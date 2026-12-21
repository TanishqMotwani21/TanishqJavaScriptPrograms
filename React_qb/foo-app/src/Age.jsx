import React from 'react'

function Age(age,name) {

    // let age = Number(prompt("Enter Age "));
    // let text = document.querySelector("#text_area")
    let message =""
    if(age<18){
            // text.textContent= "You are Minor"
            message ="You are Minor "+name
    }
    else if(age>=18 && age<=60){
        //  text.textContent= "You are an Adult"
        message ="You are an Adult "+name
    }
    else{
        //  text.textContent= "You are Senior Citizen"
        message ="You are an Senior Citizen "+name
    }
  return (
    <div>
        {message}
    </div>
  )
}
export default Age
