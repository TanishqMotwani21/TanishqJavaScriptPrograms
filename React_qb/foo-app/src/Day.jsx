import React from 'react'

function Day() {

    const date = new Date();
    let dayNumber = date.getDay();
    let message = "";
    let exactday = "";
    switch(dayNumber){
        case 0 :message = "Today is Sunday ....... Enjoy the Holiday!!";
                    break;
        case 6:message = "Today is Saturday ............ Happy Weekend!";
                    break;
        case 1 : exactday = "Monday"
                    message = `Today is ${exactday} ....Have a Great Day!! `;
                    break;
        case 2 : exactday = "Tuesday"
                    message = `Today is ${exactday} ....Have a Great Day!! `;
                    break;
        case 3 : exactday = "Wednesday"
                    message = `Today is ${exactday} ....Have a Great Day!! `;
                    break;
        case 4 : exactday = "Thursday"
                    message = `Today is ${exactday} ....Have a Great Day!! `;
                    break;
        case 5 : exactday = "Friday"
                    message = `Today is ${exactday} ....Have a Great Day!! `;
                    break;
    }
  return (
    <div>
    {message}
    </div>
    
  );
}
export default Day