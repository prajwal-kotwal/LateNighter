// models/transactionModel.js
const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

function getAllTransactions() {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM `Transaction`', (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

function createTransaction({ portfolio_id, asset_id, transaction_date, transaction_type, quantity, price }) {
  return new Promise((resolve, reject) => {
    const id = uuidv4();
    db.query(
      `INSERT INTO \`Transaction\`
       (transaction_id, portfolio_id, asset_id, transaction_date, transaction_type, quantity, price)
       VALUES (?,?,?,?,?,?,?)`,
      [id, portfolio_id, asset_id, transaction_date, transaction_type, quantity, price],
      (err, result) => {
        if (err) return reject(err);
        resolve({ insertId: result.insertId, transaction_id: id });
      }
    );
  });
}

function updateTransaction(id, { transaction_date, transaction_type, quantity, price }) {
  return new Promise((resolve, reject) => {
    db.query(
      `UPDATE \`Transaction\`
       SET transaction_date = ?, transaction_type = ?, quantity = ?, price = ?
       WHERE transaction_id = ?`,
      [transaction_date, transaction_type, quantity, price, id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}

function deleteTransaction(id) {
  return new Promise((resolve, reject) => {
    db.query(
      'DELETE FROM `Transaction` WHERE transaction_id = ?',
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}

module.exports = {
  getAllTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction
};
