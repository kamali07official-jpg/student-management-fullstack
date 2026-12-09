const mysql = require('mysql2/promise');

const base = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  ...(process.env.DB_SSL === 'true' ? { ssl: { rejectUnauthorized: false } } : {})
};
const DB_NAME = process.env.DB_NAME || 'student_management';
let pool;

async function init() {
  // Cloud providers often give a ready database and block CREATE DATABASE, so this is allowed to fail
  try {
    const conn = await mysql.createConnection(base);
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await conn.end();
  } catch (e) { console.log('Skipping CREATE DATABASE:', e.message); }

  pool = mysql.createPool({ ...base, database: DB_NAME, waitForConnections: true, connectionLimit: 10 });
  await pool.query(`
    CREATE TABLE IF NOT EXISTS students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      roll_no VARCHAR(20) NOT NULL UNIQUE,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(120) NOT NULL UNIQUE,
      phone VARCHAR(15) NOT NULL,
      department VARCHAR(80) NOT NULL,
      year TINYINT NOT NULL,
      city VARCHAR(80) DEFAULT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )`);
  console.log(`MySQL ready -> "${DB_NAME}"`);
}

module.exports = { init, query: (sql, params) => pool.query(sql, params) };
