let products = []
function calculateTotal(){
    let finalBill = 0;
    for(let i = 1;i<=4;i++){
            let name = document.querySelector("#prodname" +i).value;
            let price = document.querySelector("#prodprice"+i).value;
            let quantity = document.querySelector("#prodquantity"+i).value;

            let obj = {
                name:name,
                price:price,
                quantity:quantity
            }
            products.push(obj)
    
    if(products.name === ""){

    }
    else{
             let total = price * quantity;
        finalBill += total;

        let totalElement = document.querySelector("#totalprod" + i);

        totalElement.textContent =
            name + " Total: " + total;
    }

    document.querySelector("#finalbill").textContent =
        "Final Bill: " + finalBill;

    }
    console.log(products)
}
