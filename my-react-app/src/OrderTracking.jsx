import React, { useEffect, useState } from "react";
import axios from "axios";

function OrderTracking() {
    const [products, setProducts] = useState([]);

    const getProducts = async () => {
        const res = await axios.get("http://localhost:5000/products");
        setProducts(res.data.slice(0, 4));
    };

    useEffect(() => {
        getProducts();
    }, []);

    const orderProduct = async (productName) => {
        await axios.post("http://localhost:5000/order", {
            productName
        });
        alert("Order Placed");
    };

    return (
        <div>
            <h2>Products</h2>

            {products.map(product => (
                <div key={product._id}>
                    <h3>{product.name}</h3>
                    <p>Price: {product.price}</p>
                    <p>Quantity: {product.quantity}</p>

                    <button onClick={() => orderProduct(product.name)}>
                        Order
                    </button>
                </div>
            ))}
        </div>
    );
}

export default OrderTracking;
