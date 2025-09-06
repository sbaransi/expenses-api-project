import React, { useEffect, useState } from "react";
import { mainAxios } from "@/services/main-axios"; // adjust path if needed

type Order = {
  orderId: number;
  employeeFullName: string;
  customerFullName: string;
  shippingFee: number;
  shipCity: string;
};

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mainAxios.get("/orders").then(res => {
      setOrders(res.data.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Orders</h2>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Employee Name</th>
            <th>Customer Name</th>
            <th>Shipping Fee</th>
            <th>Ship City</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.orderId}>
              <td>{order.orderId}</td>
              <td>{order.employeeFullName}</td>
              <td>{order.customerFullName}</td>
              <td>{order.shippingFee}</td>
              <td>{order.shipCity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}