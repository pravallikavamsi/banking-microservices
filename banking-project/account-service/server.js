const express = require('express');
const mysql = require('mysql2');
const axios = require('axios');

const app = express();

const db = mysql.createConnection({
    host: 'mysql-service',
    user: 'root',
    password: 'password',
    database: 'bankdb'
});

app.get('/account', async (req, res) => {

    db.query('SELECT * FROM accounts', async (err, results) => {

        await axios.get('http://notification-service:3000/notify');

        res.json(results);
    });
});

app.listen(3000, () => {
    console.log('Account Service Running');
});
