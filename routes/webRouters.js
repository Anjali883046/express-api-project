const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Welcome to Express');
});

router.get('/about', (req, res) => {
    res.send('About Page');
});

router.get('/contact', (req, res) => {
    res.send('Contact Page');
});

module.exports = router;

app.get('/users/:id', (req, res) => {
    res.send(`User ID: ${req.params.id}`);
});
router.post('/',
createProduct);

app.use('/api/v1', v1Routes);
app.use('/api/v2', v2Routes);