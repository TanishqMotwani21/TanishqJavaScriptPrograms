
const inventory = [
   { id: 1, name: "Laptop", stock: 5, threshold: 10 },
   { id: 2, name: "Mouse", stock: 15, threshold: 10 },
   { id: 3, name: "Keyboard", stock: 3, threshold: 5 }
   ];
const outOfStockItems = []
// for(let i =0;i<3;i++)
// {
//     if(inventory[i].stock<inventory[i].threshold)
//     {
//         outOfStockItems.push(inventory[i])
//     }
// }
// console.log(outOfStockItems);


// for each takes a callback as parameter 
// for every element , the callback function is called by passing individual element 
inventory.forEach((elem)=>{
    if(elem.stock<elem.threshold)
    {
        outOfStockItems.push(elem);
    }
})
console.log(outOfStockItems);
// print id +name , eg 1-Laptop of all items using for each loop

// inventory.forEach((elem)=>{
//     console.log(elem.id+ "-"+ elem.name )
// })

let newArray = inventory.filter((elem)=>elem.stock<elem.threshod)
console.log(newArray);