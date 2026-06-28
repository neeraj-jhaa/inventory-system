import React, { useEffect, useState } from "react";
import { orderItemApi } from "../services/api";

export default function OrderItems() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await orderItemApi.getAll();
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Order Items</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Order ID</th>
            <th>Product ID</th>
            <th>Quantity</th>
            <th>Unit Price</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.order_id}</td>
              <td>{item.product_id}</td>
              <td>{item.quantity}</td>
              <td>{item.unit_price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}