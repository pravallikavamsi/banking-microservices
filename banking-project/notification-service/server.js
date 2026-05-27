const express = require('express');
const app = express();

app.get('/notify', (req, res) => {
    console.log('Notification Sent');
    res.send('Notification Sent');
});

app.listen(3000, () => {
    console.log('Notification Service Running');
});
