require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./auth/routes');
const fileRoutes = require('./file/routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/auth', authRoutes);
app.use('/file', fileRoutes);

module.exports = app;