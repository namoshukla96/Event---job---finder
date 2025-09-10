import React from 'react'

function ChatBox() {
   const [form, setForm] = useState({ text: "" });
  return (
    <div>
        <div>

        </div>
    <div> <input type='text' placeholder='type here....' value={value} onChange={()=>setForm(prev)=>{{...prev,e.target.value}}}/></div> 
    </div>
  )
}

export default ChatBox
