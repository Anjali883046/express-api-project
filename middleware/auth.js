function auth(req, res, next) {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }

    next();
}

module.exports = auth;

app.use((err, req, res, next) => {

    res.status(500).json({
        success: false,
        message: err.message
    });
});
const jwt = require('jsonwebtoken');

const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
);
jwt.verify(
    token,
    process.env.JWT_SECRET
);