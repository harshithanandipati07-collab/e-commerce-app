const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

const DATA_FILE = 'data.json';

// Simple Test Route
app.get('/', (req, res) => {
    res.send('Server is working perfectly!');
});

// Get Products
app.get('/products', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    res.json(data);
});

// Add Product
app.post('/products', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    data.push(req.body);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.status(201).json({ message: "Product added!" });
});

app.listen(5000, () => console.log('Server is running on port 5000'));

