
import React, { useState } from "react";
import axios from "axios";

function AddProduct() {
    const [quantit, setQuantit] = useState({
        name:'',price:'',quantity:''
    });
    const addProduct = async () => {
        await axios.post("http://localhost:5000/add",quantit);

        alert("Product Added Successfully");
        setQuantit("");
    };
    function  handle(e){setQuantit({...quantit,[e.target.name]:e.target.value})

    }

    return (
        <div>
            <h2>Add Product</h2>

            <input placeholder="Product Name"
                // value={name}
                name="name"
                onChange={handle} />

            <input placeholder="Price"
                // value={price}
                name="price"
                onChange={handle} />

            <input placeholder="Quantity"
                // value={quantity}
                name="quantity"
                onChange={handle} />

            <button onClick={addProduct}>Add Product</button>
        </div>
    );
}

export default AddProduct;
