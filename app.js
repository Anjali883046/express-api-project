const express = require('express');

const app = express();

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.listen(3000);

const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to Express');
});

app.get('/about', (req, res) => {
    res.send('About Page');
});

app.get('/contact', (req, res) => {
    res.send('Contact Page');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
const express = require('express');
const app = express();

// Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next(); // Move to next middleware/route
});

app.get('/', (req, res) => {
    res.send('Home Page');
});

app.listen(3000);
const auth = require('./middleware/auth');

app.get('/profile', auth, (req, res) => {
    res.send('Welcome User');
});
const express = require('express');
const app = express();

const productRoutes =
require('./routes/productRoutes');

app.use('/products', productRoutes);

app.listen(3000);
const connectDB =
require('./config/db');

connectDB();
const helmet = require('helmet');
const cors = require('cors');

app.use(helmet());
app.use(cors());

const compression =
require('compression');

app.use(compression());
const rateLimit =
require('express-rate-limit');

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
}));

const express = require('express');
const app = express();

app.listen(3000, () => {
    console.log('Server running on port 3000');
});