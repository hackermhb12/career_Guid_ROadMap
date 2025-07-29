const express = require('express');
const mysql = require('mysql2');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: './.env' });
const app = express();

// MySQL connection setup
const db = mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
});

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve static files from the "src" directory
app.use('/src', express.static(path.join(__dirname, 'src')));

// Middleware to parse form data and JSON
app.use(express.urlencoded({ extended: true })); // ✅ updated here
app.use(express.json());

// Set view engine
app.set('view engine', 'hbs');

// Connect to database
db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err.stack);
        return;
    }
    console.log('Connected to MySQL database✅');
});

// Define routes
app.use('/', require('./routes/pages'));

// Remove or comment out the old auth route if present
// app.use('/auth', require('./routes/auth'));

// This route will catch POST requests to /auth/login and redirect to homepage.html
app.post('/auth/login', (req, res) => {
    res.redirect('/src/homepage.html');
});

// Other routes and middleware...

// Start server
const PORT = 8000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
