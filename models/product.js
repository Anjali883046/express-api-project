const mongoose = require('mongoose');

const productSchema =
new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    }

});

module.exports =
mongoose.model(
    'Product',
    productSchema
);
app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {

    const product = products.find(
        p => p.id == req.params.id
    );

    res.json(product);
});

app.post('/products', (req, res) => {

    products.push(req.body);

    res.json({
        message: 'Product Added'
    });
});
const asyncHandler =
require('express-async-handler');

app.get('/products',
asyncHandler(async(req,res)=>{

    const products =
    await Product.find();

    res.json(products);

}));