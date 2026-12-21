import React, { useState } from 'react'

function Contact() {
    const [username,setUsername]= useState();
    const [message,setMessage] = useState();
    function onSubmitButton(e){
        e.preventDefault();
        setMessage(`Thankyou ${username} !`)
    }
  return (
    <div>
        <h1>This is Contact Us Page</h1>
        <form onSubmit={onSubmitButton} >
            <input type="text" value={username} onChange={(event)=>setUsername(event.target.value)} />
            <button >SUBMIT</button>
        </form>
        <p>{message}</p>
    </div>
  )
}
export default Contact;