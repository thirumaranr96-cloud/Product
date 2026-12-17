
import React, { useEffect, useState } from "react";
import axios from "axios";

function ShowProduct() {
    const [products, setProducts] = useState([]);

    const getProducts = async () => {
        const res = await axios.get("http://localhost:5000/products");
        setProducts(res.data);
    };

    useEffect(() => {
        getProducts();
    }, []);

    const deleteProduct = async (id) => {
        await axios.delete("http://localhost:5000/delete/" + id);
        getProducts();
    };

    const updateProduct = async (id, name, price, quantity) => {
        const newName = prompt("Enter Product Name", name);
        const newPrice = prompt("Enter Price", price);
        const newQuantity = prompt("Enter Quantity", quantity);

        if (newName === null || newPrice === null || newQuantity === null) return;

        await axios.put("http://localhost:5000/update/" + id, {
            name: newName,
            price: Number(newPrice),
            quantity: Number(newQuantity)
        });

        getProducts();
    };

    const orderProduct = async (name) => {
        await axios.post("http://localhost:5000/order", {
            productName: name
        });

        alert("Order Placed");
    };

    return (
        <div>
            <h2>Show Products</h2>

            {products.map(p => (
                <div key={p._id}>
                    <h3>{p.name}</h3>
                    <p>Price: {p.price}</p>
                    <p>Quantity: {p.quantity}</p>

                    <button onClick={() =>
                        updateProduct(p._id, p.name, p.price, p.quantity)}>
                        Update
                    </button>

                    <button onClick={() => deleteProduct(p._id)}>
                        Delete
                    </button>

                    <button onClick={() => orderProduct(p.name)}>
                        Order
                    </button>
                </div>
            ))}
        </div>
    );
}

export default ShowProduct;
