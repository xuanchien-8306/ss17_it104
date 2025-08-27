import React, { useState } from 'react'

 function B7() {
    const [address, setAddress] = useState("");
    const handleAddress = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setAddress(e.target.value);
    }
  return (
    <div>
        <p>Thành phố: {address ? address : ""}</p>
        <select value={address} onChange={handleAddress}> 
            <option value="">Chọn thành phố</option>
            <option value="Hà Nội">Hà Nội</option>
            <option value="Hà Nam">Hà Nam</option>
            <option value="Ninh Bình">Ninh Bình</option>
            <option value="Nghệ An">Nghệ An</option>
        </select>
    </div>
  )
}
export default B7