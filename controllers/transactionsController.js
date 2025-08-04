// controllers/transactionsController.js
const Tx = require('../models/transactionModel');

exports.getAll = async (req, res) => {
  try {
    const rows = await Tx.getAllTransactions();
    res.status(200).json(rows);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.create = async (req, res) => {
  try {
    const result = await Tx.createTransaction(req.body);
    res.status(201).json({ transaction_id: result.transaction_id });
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
};

exports.update = async (req, res) => {
  try {
    await Tx.updateTransaction(req.params.id, req.body);
    res.sendStatus(204);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to update transaction' });
  }
};

exports.remove = async (req, res) => {
  try {
    await Tx.deleteTransaction(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to delete transaction' });
  }
};
