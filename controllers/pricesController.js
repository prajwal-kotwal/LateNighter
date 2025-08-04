// controllers/pricesController.js
const Price = require('../models/priceModel');

exports.getAll = async (req, res) => {
  try {
    const rows = await Price.getAllPrices();
    res.status(200).json(rows);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.create = async (req, res) => {
  try {
    const result = await Price.createPrice(req.body);
    res.status(201).json({ price_history_id: result.price_history_id });
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to create price entry' });
  }
};

exports.update = async (req, res) => {
  try {
    await Price.updatePrice(req.params.id, req.body);
    res.sendStatus(204);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to update price entry' });
  }
};

exports.remove = async (req, res) => {
  try {
    await Price.deletePrice(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to delete price entry' });
  }
};
