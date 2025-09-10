import React from 'react'

function ChatBox() {
    const [value,setValue]= useState("")
  return (
    <div>
        <div>

        </div>
    <div> <input type='text' placeholder='type here....' value={value} onChange={(prev)=>{{...prev,e.target.value}}}/></div> 
    </div>
  )
}

export default ChatBox
