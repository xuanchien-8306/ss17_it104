import { useState } from "react";

function B5_Form(){
    const [title, setTitle] = useState("")
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    }
    return(
        <div>
            <input type="text" placeholder="Nhập nội dung" value={title} onChange={handleChange}/>
            {title && 
                <p>{title}</p>
            }
        </div>
    )
}

export default B5_Form