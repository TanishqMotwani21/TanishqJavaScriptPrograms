let btn = document.querySelector("#xhr");
btn.addEventListener("click",fetchProducts);

function fetchProducts()
{
    console.log("Fetch was clicked");
    const id = document.querySelector("#id");
    const todo = document.querySelector("#todo");
    const completed = document.querySelector("#completed");
    const userID = document.querySelector("#userID");    
    const xhr = new XMLHttpRequest();
    // connection set kro
    xhr.open("GET","https://dummyjson.com/todos");
    // contract sign kro
    xhr.addEventListener("loadend", ()=>{

        let ul = document.querySelector("#result");

        console.log("data was fetched");
        const resp = xhr.response;
        const todos = resp.todos;
        // console.log(todos);
       for (let elem of todos) {
               let li = document.createElement("li");
               let button = document.createElement("button");
                button.textContent = "View More"
            
                li.textContent = elem.todo
                li.appendChild(button)
                ul.appendChild(li)
            if(!elem.completed)
            {
                li.style.color = "red"
            }
            else
            {
                li.style.color = "green"
            }

            button.addEventListener('click',()=>{
                console.log(elem.id);
                let xhr1 = new XMLHttpRequest();
                xhr1.open("GET","https://dummyjson.com/todos/" + elem.id);
                
                xhr1.addEventListener("loadend",()=>{
                        console.log(xhr1.response);
                        const obj = xhr1.response;

                        id.textContent=obj.id;
                        todo.textContent = obj.todo;
                        completed.textContent = obj.completed;
                        userID.textContent = obj.userID;
                })
                xhr1.responseType ='json'
                xhr1.send();
            });
       }
        // console.log(xhr.response)
    });
    // finally hit the request
    xhr.responseType = "json"
    xhr.send();

    console.log('Hello');
}