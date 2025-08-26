import { useState } from "react";

interface Product{
    id: number,
    name: string,
    price: number,
    quantity: number
}

function B2(){
    const [user, setUser] = useState<Product>({id:1, name:"bánh mì", price: 20, quantity: 50});
    return( 
        <div>
            <h2>Thông tin sản phẩm</h2>
            <p>Id: {user.id}</p>
            <p>Name: {user.name}</p>
            <p>Price: {user.price} $</p>
            <p>Quantity: {user.quantity}</p>

            {/* Hoặc {user.map((item) => (
                <p key={item.id}>
                    Id: {item.id} <br/>Name: {item.name} <br />Price: {item.price}$ <br />Quantity: {item.quantity}
                </p>
            ))} */}
        </div>
    )
}

export default B2