// app.js
require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const assetsRoutes       = require('./routes/assetsRoutes');
const transactionsRoutes = require('./routes/transactionsRoutes');
const pricesRoutes       = require('./routes/pricesRoutes');
const portfolioRoutes    = require('./routes/portfolioRoutes');

const app = express();

// Enable CORS
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Mount the API routes
app.use('/assets',       assetsRoutes);
app.use('/transactions', transactionsRoutes);
app.use('/prices',       pricesRoutes);
app.use('/portfolio',    portfolioRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
