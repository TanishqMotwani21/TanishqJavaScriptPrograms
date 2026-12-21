import React from 'react'

function Home() {
    function showAlert(){
        alert("Hello from Home Page!");
    }
  return (
    <div>
        <h1>Welcome to the Home Page</h1>
        <button onClick={showAlert}>Display</button>
    </div>
  )
}
export default Home;
