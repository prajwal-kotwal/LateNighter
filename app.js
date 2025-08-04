// app.js
require('dotenv').config();
const express = require('express');

const assetsRoutes       = require('./routes/assetsRoutes');
const transactionsRoutes = require('./routes/transactionsRoutes');
const pricesRoutes       = require('./routes/pricesRoutes');
const portfolioRoutes    = require('./routes/portfolioRoutes');

const app = express();
app.use(express.json());

app.use('/assets',       assetsRoutes);
app.use('/transactions', transactionsRoutes);
app.use('/prices',       pricesRoutes);
app.use('/portfolio',    portfolioRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
