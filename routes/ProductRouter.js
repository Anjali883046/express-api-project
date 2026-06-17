const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('All Products');
});

module.exports = router;
const express = require('express');
const router = express.Router();

const {
    getProducts
} = require('../controllers/productController');

router.get('/', getProducts);

module.exports = router;
require('dotenv').config();
const request =
require('supertest');

describe('GET /products', () => {

    test('Should return products',
    async () => {

        const res =
        await request(app)
            .get('/products');

        expect(res.statusCode)
        .toBe(200);

    });
});