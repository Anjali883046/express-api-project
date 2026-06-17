exports.getProducts = (req, res) => {

    res.json([
        {
            id: 1,
            name: 'Laptop'
        }
    ]);
};

const Product =
require('../models/Product');

exports.createProduct =
async (req, res) => {

    const product =
    await Product.create({

        name: req.body.name,
        price: req.body.price

    });

    res.json(product);
};