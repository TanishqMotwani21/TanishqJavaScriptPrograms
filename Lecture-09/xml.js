let btn = document.querySelector("#xhr");
btn.addEventListener("click",fetchProducts);

function fetchProducts()
{
    console.log("Fetch was clicked");

    const xhr = new XMLHttpRequest();
    // connection set kro
    xhr.open("GET","https://dummyjson.com/products");
    // contract sign kro
    xhr.addEventListener("loadend", ()=>{
        console.log("data was fetched");
        console.log(xhr.response)
    })
    // finally hit the request
    xhr.send();

    console.log('Hello');
}