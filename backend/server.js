const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const { getAllUsers } = require('./models/User')
const authRoutes = require("./routes/auth");
const customerRoutes = require("./routes/customers");

app.use(cors());
app.use(express.json());

// Health check 
app.get('/', (req, res) => {
    res.send("Backend is running");
})
// TODO: import routes here
app.get('/users', (req, res) => {
    getAllUsers((err, users) =>{
        if (err) return res.status(500).json({ error: err.message});
        res.json(users);
    })
});
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);

})