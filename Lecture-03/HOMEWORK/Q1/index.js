// take input subject , marks
// store this data in a array of objects
// calculate avg of marks 
let items = [];

function Calculate() {
    let id = document.querySelector("#Std_id").value;
    let marksElements = document.querySelectorAll(".mark");

    let marks = [];
    let total = 0;
    for(let elem of marksElements){
        let value = +(elem.value);
        marks.push(value);
        total += value;
    }
       
    let average = total / marks.length;

    let obj = {
        id: id,
        marks: marks,
        total: total,
        average: average
    };

    items.push(obj);

    console.log(items);
    let totalmarks = document.querySelector("#total_marks");
    totalmarks.textContent = "Total is: " + total;

    let avgElement = document.querySelector("#avg");
    avgElement.textContent = "Average is: " + average.toFixed(2);
}
