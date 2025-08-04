const express = require('express');
const dotenv = require('dotenv');
const userRoutes = require('./routes/user.routes');

dotenv.config();

const app = express();
app.use(express.json()); // parse JSON request bodies

app.use('/users', userRoutes);

module.exports = app;
