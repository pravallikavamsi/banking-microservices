const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Loan Service Running');
});

app.listen(3000, () => {
    console.log('Loan Service Running');
});
