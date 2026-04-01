// create server
const express = require('express');
const cookieParser = require('cookie-parser');
const authRouters = require('./routes/auth.routes');
const foodRouters = require('./routes/food.routes');
const foodPartnerRouters = require('./routes/food-partner.routes');
const cors = require('cors');

const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Hello world");
})
app.use('/api/auth', authRouters);
app.use('/api/food', foodRouters);
app.use('/api/food-partner', foodPartnerRouters);

module.exports = app;