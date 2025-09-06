const mysql = require("mysql2/promise");

async function seedUsers({ host, user, password, database = "northwind", port = 3306 }) {
  const conn = await mysql.createConnection({ host, user, password, database, port });
  try {
    // Drop table if exists to start fresh
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(100) NOT NULL,
        password VARCHAR(100) NOT NULL,
        age INT,
        address VARCHAR(200)

      )
    `);

    // Insert a dummy user for integration tests
    await conn.execute(
      `INSERT INTO users (email, password, age, address) VALUES (?, ?, ?, ?)`,
      ["dummy@example.com", "1234", 30, "123 Admin St"]
    );

    console.log("Seeded users table.");
  } catch (error) {
    console.error("Error seeding users table:", error);
    throw error;
  } finally {
    await conn.end();
  }
}

seedUsers({
  host: "localhost",
  user: "root",
  password: "root",
  database: "northwind",
  port: 3306,
}).catch(console.error);