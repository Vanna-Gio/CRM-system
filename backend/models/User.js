const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Get all users
const getAllUsers = (callback) =>{
    const query = 'SELECT id, name, email, role FROM users';
    db.query (query, (err, results) =>{
        if (err) return callback (err);
        callback (null, results);
    });
}


//signup
const createUser = (name, email, password, role = 'staff', callback) =>{
    bcrypt.hash(password, 10, (err, hashedPassword) =>{
        if (err) return callback(err);
        const query = 'INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)';
        db.query(query,[name, email, hashedPassword, role], (err, result) =>{
            if (err) return callback(err);
            callback(null, {id: result.insertId, name, email, role});
        });
    });
} ;

//Login
const loginUser = (email, password, callback) =>{
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], (err, results) =>{
        if (err) return callback(err);
        if ( results.length === 0) return callback (null, null);

        const user = results[0];
        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) return callback (err);
            if (!isMatch) return callback ( null, null);
            // create JWT token
            const token = jwt.sign(
                {id: user.id, name: user.name, email: user.email, role: user.role},
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );
            callback (null, token);
        });
    });
};

module.exports = { getAllUsers, createUser, loginUser };