/**
 * Write a program in JavaScript that
1. Takes input of 5 subject marks from the user, use an array to store the marks
2. Calculates the total and percentage using switch structure
3. Write a function to display the grade based on the percentage:
o ≥ 90 → Grade A
o ≥ 75 and < 90 → Grade B o ≥ 50 and < 75 → Grade C
 
o < 50 → Fail
4. Print the result using alert or console.log.

 */



// 
// let productInMyCart = [
//     {
//         title:"Tshirt",
//         description:"Comfortable",
//         price:500,
//         size:"M",
//         quantity :1,
//     },
//     {
//         title:"Jean",
//         description:"Comfortable",
//         price:600,
//         size:"M",
//         quantity :2,
//     },
//     {
//         title:"Cap",
//         description:"Comfortable",
//         price:50,
//         size:"M",
//         quantity :5,
//     }
// ]
// let total = 0;
// // for each loop
// // elem is every individual element not an index
// for(let elem of productInMyCart){
//     total += (elem.price*elem.quantity);
// }
// console.log("total amount "+total);


//calculate number of pending tasks and print in console

// let todos = [
//   {
//     id: 1,
//     todo: "Do something nice for someone you care about",
//     completed: false,
//     userId: 152,
//   },
//   {
//     id: 2,
//     todo: "Memorize a poem",
//     completed: true,
//     userId: 13,
//   },
//   {
//     id: 3,
//     todo: "Watch a classic movie",
//     completed: true,
//     userId: 68,
//   },
//   {
//     id: 4,
//     todo: "Watch a documentary",
//     completed: false,
//     userId: 84,
//   },
//   {
//     id: 5,
//     todo: "Invest in cryptocurrency",
//     completed: false,
//     userId: 163,
//   },
//   {
//     id: 6,
//     todo: "Contribute code or a monetary donation to an open-source software project",
//     completed: false,
//     userId: 69,
//   },
//   {
//     id: 7,
//     todo: "Solve a Rubik's cube",
//     completed: true,
//     userId: 76,
//   },
//   {
//     id: 8,
//     todo: "Bake pastries for yourself and neighbor",
//     completed: true,
//     userId: 198,
//   },
//   {
//     id: 9,
//     todo: "Go see a Broadway production",
//     completed: false,
//     userId: 7,
//   },
//   {
//     id: 10,
//     todo: "Write a thank you letter to an influential person in your life",
//     completed: true,
//     userId: 9,
//   },
//   {
//     id: 11,
//     todo: "Invite some friends over for a game night",
//     completed: false,
//     userId: 104,
//   },
//   {
//     id: 12,
//     todo: "Have a football scrimmage with some friends",
//     completed: false,
//     userId: 32,
//   },
//   {
//     id: 13,
//     todo: "Text a friend you haven't talked to in a long time",
//     completed: true,
//     userId: 2,
//   },
//   {
//     id: 14,
//     todo: "Organize pantry",
//     completed: false,
//     userId: 46,
//   },
//   {
//     id: 15,
//     todo: "Buy a new house decoration",
//     completed: true,
//     userId: 105,
//   },
//   {
//     id: 16,
//     todo: "Plan a vacation you've always wanted to take",
//     completed: true,
//     userId: 162,
//   },
//   {
//     id: 17,
//     todo: "Clean out car",
//     completed: false,
//     userId: 71,
//   },
//   {
//     id: 18,
//     todo: "Draw and color a Mandala",
//     completed: true,
//     userId: 6,
//   },
//   {
//     id: 19,
//     todo: "Create a cookbook with favorite recipes",
//     completed: true,
//     userId: 53,
//   },
//   {
//     id: 20,
//     todo: "Bake a pie with some friends",
//     completed: false,
//     userId: 162,
//   },
//   {
//     id: 21,
//     todo: "Create a compost pile",
//     completed: false,
//     userId: 13,
//   },
//   {
//     id: 22,
//     todo: "Take a hike at a local park",
//     completed: true,
//     userId: 37,
//   },
//   {
//     id: 23,
//     todo: "Take a class at local community center that interests you",
//     completed: true,
//     userId: 65,
//   },
//   {
//     id: 24,
//     todo: "Research a topic interested in",
//     completed: true,
//     userId: 130,
//   },
//   {
//     id: 25,
//     todo: "Plan a trip to another country",
//     completed: false,
//     userId: 140,
//   },
//   {
//     id: 26,
//     todo: "Improve touch typing",
//     completed: false,
//     userId: 178,
//   },
//   {
//     id: 27,
//     todo: "Learn Express.js",
//     completed: false,
//     userId: 194,
//   },
//   {
//     id: 28,
//     todo: "Learn calligraphy",
//     completed: false,
//     userId: 80,
//   },
//   {
//     id: 29,
//     todo: "Have a photo session with some friends",
//     completed: true,
//     userId: 91,
//   },
//   {
//     id: 30,
//     todo: "Go to the gym",
//     completed: true,
//     userId: 142,
//   },
// ]
// let pending = 0
// for (let elem of todos){
//     if(!elem.completed){
//         console.log(elem.todo)
//         pending +=1
//     }
    
// }
// console.log(pending)
// let para = document.getElementById("para")
// console.log(para.textContent)

// let h2 = document.getElementById("heading2")
// console.log(h2.textContent)

// let ip = document.getElementById("username")
// console.log(ip.value)
// // get all elements by classname
// let pelements = document.getElementsByClassName("paras");
// // console.log(pelements.textContent); -- incorrect ,pelements is an arrays
// for(let i= 0;i<pelements.length;i++){
//     console.log(pelements[i].textContent);
// }

// let p2 = document.querySelector("#para");
// console.log(p2.textContent);
// //querySelector brings first match
// // querySelectorAll bring the whole matched array

// function onFormSubmit(){
//     let elem = document.querySelector("#username")
//     console.log("You Entered " +elem.value)

//     let ans = document.querySelector("#answer");
//     ans.textContent = "You Entered : "
//     ans.textContent += elem.value
// }
let items = [] 
function onFormSubmit(){
    let idelem = document.querySelector("#Item_Id")
    let id = idelem.value
    let nameelem = document.querySelector("#Item_Name")
    let name = nameelem.value
    let costelem = document.querySelector('#Item_Cost')
    let cost = costelem.value
    let quantityelem = document.querySelector('#Item_Qty')
    let quantity = quantityelem.value

    // let totalprice = document.querySelector('#total_price');
    // totalprice.textContent = "Cost is : "
    // totalprice.textContent += (cost*quantity)

    let obj = {
        id : id,
        name :name,
        cost : cost,
        quantity:quantity
    }
    
    items.push(obj)
    console.log(items)

    idelem.value = ""
    nameelem.value =""
    costelem.value = ""
    quantityelem.value = ""
    let total= 0
    for(let elem of items){
    total +=  (elem.cost*elem.quantity)
    }
    let totalprice = document.querySelector("#total_price")
    totalprice.textContent= "Cost is "
    totalprice.textContent += total
} 
