
let medicines = [];
let count = 0;

function Calculate() {
    let medicine = document.querySelector("#medicines").value;
    let rate = Number(document.querySelector("#rate").value);
    let quantity = Number(document.querySelector("#quantity").value);

    // Validation
    if (rate <= 0 || quantity <= 0 ||
        document.querySelector("#rate").value === "" ||
        document.querySelector("#quantity").value === "") {
        alert("Please enter a valid rate and quantity!");
        return;
    }

    // Create object
    let obj = {
        medi: medicine,
        rate: rate,
        quantity: quantity
    };

    medicines.push(obj);
    count++;

    // Create table row
    let tr = document.createElement("tr");

    let td1 = document.createElement("td");
    td1.textContent = count;

    let td2 = document.createElement("td");
    td2.textContent = medicine;

    let td3 = document.createElement("td");
    td3.textContent = rate.toFixed(2);

    let td4 = document.createElement("td");
    td4.textContent = quantity;

    let td5 = document.createElement("td");
    td5.textContent = (rate * quantity).toFixed(2);

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    tr.appendChild(td5);

    // Add row to table body
    let table = document.querySelector("#medicineTable tbody");
    table.appendChild(tr);

    // Calculate total price
    let total_price = 0;

    for (let i = 0; i < medicines.length; i++) {
        total_price += medicines[i].rate * medicines[i].quantity;
    }

    let total = document.querySelector("#totalprice");
    total.textContent = "Total Price: $" + total_price.toFixed(2);

    // Clear inputs
    document.querySelector("#rate").value = "";
    document.querySelector("#quantity").value = "";
}
