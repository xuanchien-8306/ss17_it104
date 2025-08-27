import React, { useState } from 'react'

function B6() {
    const [count, setCount] = useState("");
    const handleCount = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setCount(e.target.value);
    }
  return (
    <div>
        <textarea value={count} onChange={handleCount}/>
        <p>Số ký tự: {count.length}</p>
    </div>
  )
}

export default B6