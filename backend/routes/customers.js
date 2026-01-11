const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const { getAllCustomers, getCustomerById, createCustomer, updateCustomer, deleteCustomer } = require('../models/Customer');
const adminOnly = require('../middleware/admin');
//All routes require athentication
router.use(authenticate);

// get all customers
router.get('/', (req, res) => {
    getAllCustomers((err, customers) => {
        if (err) return res.status(500).json({error: err.message});
        res.json(customers);
    });
});
//Get customer by ID
router.get('/:id', (req, res) => {
    getCustomerById(req.params.id, (err, customer) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!customer) return res.status(404).json({ error: 'Customer not found' });
        res.json(customer);
    })
});

//Create new customer
// Create customer
router.post('/', (req, res) => {
  createCustomer(req.body, (err, customer) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Customer created ', customer });
  });
});

// Update customer
router.put('/:id', (req, res) => {
  updateCustomer(req.params.id, req.body, (err, customer) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Customer updated ', customer });
  });
});

// Delete customer
router.delete('/:id', authenticate, adminOnly, (req, res) => {
    deleteCustomer(req.params.id, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Customer deleted ' });
    });
});


module.exports = router;