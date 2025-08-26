import { useState } from "react";

function B4_Toggle(){
    const [title, setTitle] = useState(true);
    const handleChange = () => {
        setTitle(!title);
    }
    return(
        <div>
            {title && <h2>Tiêu đề văn bản</h2>}
            <button onClick = {handleChange}> {title?"Ẩn":"Hiện"} </button>
        </div>
    )   
}

export default B4_Toggle