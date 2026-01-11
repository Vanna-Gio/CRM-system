const db = require('../config/db');

// get all customers
const getAllCustomers = (callback) => {
    db.query('SELECT * FROM customers', (err, results) =>{
        if (err) return callback(err);
        callback(null, results);
    });

};
//Get customer by ID 
const getCustomerById = (id, callback) =>{
    db.query('SELECT * FROM customers WHERE id = ?', [id], (err, result) =>{
        if (err) return callback(err);
        callback(null, result[0]);
    });
    
};

//Create new customer
const createCustomer = (customer, callback) => {
    const { name, email, phone, address } = customer;
    db.query(
        'INSERT INTO customers (name, email, phone, address) VALUES (?,?,?,?)',
        [name, email, phone, address],
        (err, result) => {
            if (err) return callback(err);
            callback(null, { id: result.insertId, ...customer });
        }
    )
}

// Update customer
const updateCustomer = (id, customer, callback) => {
    const {name, email, phone, address } = customer;
    db.query(
        'UPDATE customers SET name = ?, email = ?, phone = ?, address = ? WHERE id = ?',
        [name, email, phone, address, id],
        (err) => {
            if (err) return callback(err);
            callback(null, { id, ...customer });
        }
    );
};
//Delete customer
const deleteCustomer = (id, callback) => {
    db.query('DELETE FROM customers WHERE id = ?', [id], (err) =>{
        if (err) return callback(err);
        callback(null);
    }); 
};

module.exports = {
    getAllCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer
};