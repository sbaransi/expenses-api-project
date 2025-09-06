const mysql = require("mysql2/promise");

async function seedEmployees({ host, user, password, database = "northwind", port = 3306 }) {
  const conn = await mysql.createConnection({ host, user, password, database, port });
  try {
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS employees (
        id INT AUTO_INCREMENT PRIMARY KEY,
        company VARCHAR(100),
        last_name VARCHAR(50),
        first_name VARCHAR(50),
        email_address VARCHAR(100),
        job_title VARCHAR(50),
        business_phone VARCHAR(20),
        home_phone VARCHAR(20),
        mobile_phone VARCHAR(20),
        fax_number VARCHAR(20),
        address VARCHAR(100),
        city VARCHAR(50),
        zip_postal_code VARCHAR(20),
        country_region VARCHAR(50),
        web_page VARCHAR(255),
        notes TEXT,
        attachments VARCHAR(255)
      )
    `);

    await conn.execute(
      `INSERT INTO employees (company, last_name, first_name, email_address, job_title, business_phone, home_phone, mobile_phone, fax_number, address, city, zip_postal_code, country_region, web_page, notes, attachments)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        "Northwind Traders", "Freehafer", "Nancy", "nancy@northwindtraders.com", "Sales Representative",
        "(123)555-0100", "(123)555-0102", "(123)555-0103", "(123)555-0104", "123 1st Avenue", "Seattle", "99999", "USA",
        "http://northwindtraders.com", "", ""
      ]
    );

    console.log("Seeded employees table.");
  } finally {
    await conn.end();
  }
}

seedEmployees({
  host: "localhost",
  user: "root",
  password: "root",
  database: "northwind",
  port: 3306,
});