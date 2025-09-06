import getConnection from "../../db";

export async function getOrders() {
  console.log("=== getOrders function called ===");
  const conn = await getConnection();
  try {
    console.log("=== Database connected ===");
    const query = `
      SELECT
        o.id AS orderId,
        CONCAT(e.first_name, ' ', e.last_name) AS employeeFullName,
        CONCAT(c.first_name, ' ', c.last_name) AS customerFullName,
        o.shipping_fee AS shippingFee,
        o.ship_city AS shipCity
      FROM orders o
      JOIN employees e ON o.employee_id = e.id
      JOIN customers c ON o.customer_id = c.id
    `;
    const [rows] = await conn.execute(query);
    console.log("=== Orders query result:", rows);
    return rows;
  } catch (error) {
    console.error("=== Error in getOrders:", error);
    throw error;
  } finally {
    await conn.end();
    }
}