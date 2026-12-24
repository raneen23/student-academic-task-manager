const mysql = require('mysql2');
const dotenv = require('dotenv');
const path = require('path');

// Load database credentials from .env
dotenv.config({ path: path.join(__dirname, '.env') });

// Create MySQL connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err.message);
        return;
    }

    console.log('MySQL Database connected successfully!');
});

module.exports = db;