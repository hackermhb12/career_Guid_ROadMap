const mysql = require('mysql2');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

dotenv.config();

const db = mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
});

// --------------------- REGISTER FUNCTION ---------------------
exports.register = async (req, res) => {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
        return res.render('register', {
            message: 'Please fill in all fields.'
        });
    }

    if (password !== confirmPassword) {
        return res.render('register', {
            message: 'Passwords do not match.'
        });
    }

    db.query('SELECT email FROM web_users2 WHERE email = ?', [email], async (error, results) => {
        if (error) {
            console.error(error);
            return res.status(500).send('Internal Server Error');
        }

        if (results.length > 0) {
            return res.render('register', {
                message: 'That email is already in use'
            });
        }

        let hashedPassword = await bcrypt.hash(password, 8);

        db.query('INSERT INTO web_users2 SET ?', {
            name: name,
            email: email,
            password: hashedPassword
        }, (error, results) => {
            if (error) {
                console.error('Error saving user:', error);
                return res.status(500).send('Internal Server Error');
            }

            res.render('register', {
                message: 'User registered successfully!'
            });
        });
    });
};

// --------------------- LOGIN FUNCTION ---------------------
exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.render('login', {
            message: 'Please enter both email and password'
        });
    }

    db.query('SELECT * FROM web_users2 WHERE email = ?', [email], async (error, results) => {
        if (error) {
            console.error('Error fetching user:', error);
            return res.status(500).send('Internal Server Error');
        }

        if (results.length === 0) {
            return res.render('login', {
                message: 'Email not registered'
            });
        }

        const user = results[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.render('login', {
                message: 'Incorrect password'
            });
        }

        // Optionally create JWT token
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN
        });

        res.cookie('jwt', token, {
            httpOnly: true,
            maxAge: process.env.JWT_COOKIE_EXPIRES * 24 * 60 * 60 * 1000
        });

        res.redirect('/homepage');
    });
};
