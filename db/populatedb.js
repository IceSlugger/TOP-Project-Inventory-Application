#! /usr/bin/env node

require("dotenv").config(); // Loads variables from your .env file
const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price NUMERIC(10, 2) NOT NULL,
  number_in_stock INT DEFAULT 0,
  category_id INT REFERENCES categories(id) ON DELETE CASCADE
);

INSERT INTO categories (name, description) VALUES
  ('Guitars', 'Electric and acoustic guitars'),
  ('Amplifiers', 'Guitar and bass amplifiers');

INSERT INTO items (name, description, price, number_in_stock, category_id) VALUES
  ('Fender Stratocaster', 'Classic electric guitar', 699.99, 5, 1),
  ('Marshall Code 50', '50W Digital Combo Amp', 249.99, 3, 2);
`;

async function main() {
  console.log("Seeding database...");
  
  // Connect using individual env variables OR fall back to DATABASE_URL string
  const client = new Client({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "postgres",
    database: process.env.DB_NAME || "inventory_store",
    password: String(process.env.DB_PASSWORD || ""), 
    port: process.env.DB_PORT || 5432,
    connectionString: process.env.DATABASE_URL,
  });

  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Done!");
}

main();