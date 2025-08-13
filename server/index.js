import express from 'express';
import cors from 'cors';
import { pool } from './conexion_db.js';

const app = express();
app.use(cors());
app.use(express.json());


//get all customers

app.get('/customers', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM customers');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//post customer 


// GET cliente por id
app.get('/customers/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await pool.query('SELECT * FROM customers WHERE id_customer = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ message: 'dont exist' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.post('/customers', async (req, res) => {
    try {
        const { customer_name,
            identification,
            address,
            phone_number,
            email } = req.body;
        const [result] = await pool.query('INSERT INTO customers (customer_name, identification, address, phone_number, email) VALUES (?, ?, ?, ?, ?)',
            [customer_name, identification, address, phone_number, email]);
        res.status(201).json({ id: result.insertId, message: "Customer created" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});










// get all invoices
app.get('/invoices', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM invoices');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// get all transactions
app.get('/transactions', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM transactions');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});





//port 
const port = 3000;
app.listen(port, () => {
    console.log(`server run http://localhost:${port}`);
});