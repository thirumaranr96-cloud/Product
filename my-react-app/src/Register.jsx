import { useState } from "react";

export default function App() {
  const [id, setId] = useState("ORD123");
  const [order, setOrder] = useState(null);

  const track = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/order/${id}`);
    setOrder(res.ok ? await res.json() : null);
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Order Tracking</h2>
      <form onSubmit={track}>
        <input value={id} onChange={(e) => setId(e.target.value)} />
        <button>Track</button>
      </form>

      {order && (
        <div>
          <p>Order: {order.orderId}</p>
          <p>Item: {order.item}</p>
          <p>Status: {order.status}</p>
        </div>
      )}
    </div>
  );
}
