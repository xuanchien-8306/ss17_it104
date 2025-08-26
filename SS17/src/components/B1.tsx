import { useState } from "react";

function Display() {
    const [name, setName] = useState("Tạ Xuân Chiến")
    return(
        <div>
            <h3>Họ tên: {name}</h3>
        </div>
    )
}
export default Display