// controllers/portfolioController.js
const Portfolio = require('../models/portfolioModel');

exports.get = async (req, res) => {
  try {
    const portfolioId = process.env.PORTFOLIO_ID;
    const rows = await Portfolio.getPortfolio(portfolioId);
    res.status(200).json(rows);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to fetch portfolio' });
  }
};
