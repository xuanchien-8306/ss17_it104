import { useState } from "react";

function B3_ChangeColor(){
    const [color, setColor] = useState("black");
    const handleColor = () => {
        setColor(color === "black" ? "red" : "black");
    }

    return(
        <div>
            <h2 style={{color: color}}> Tiêu đề văn bản</h2>
            <button onClick={handleColor}>Thay đổi màu</button>
        </div>
    )
}

export default B3_ChangeColor