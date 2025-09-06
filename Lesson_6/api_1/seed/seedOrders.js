const mysql = require("mysql2/promise");

async function seedOrders({ host, user, password, database = "northwind", port = 3306 }) {
  const conn = await mysql.createConnection({ host, user, password, database, port });
  try {
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        employee_id INT NOT NULL,
        customer_id INT NOT NULL,
        shipping_fee DECIMAL(10,2) NOT NULL,
        ship_city VARCHAR(100) NOT NULL,
        order_date DATETIME NOT NULL
      )
    `);

    // Insert a dummy order for integration tests
    await conn.execute(
      `INSERT INTO orders (employee_id, customer_id, shipping_fee, ship_city, order_date) VALUES (?, ?, ?, ?, ?)`,
      [1, 1, 100.00, "Tel Aviv", new Date()]
    );

    console.log("Seeded orders table.");
  } finally {
    await conn.end();
  }
}

seedOrders({
  host: "localhost",
  user: "root",
  password: "root",
  database: "northwind",
  port: 3306,
});