// models/transactionModel.js
const db = require('../config/db');

function getAllTransactions() {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM `Transaction`', (err, results) => {
      if (err) {
        return reject(err);
      }
      resolve(results);
    });
  });
}

function createTransaction({ portfolio_id, asset_id, transaction_date, transaction_type, quantity, price }) {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO \`Transaction\`
        (portfolio_id, asset_id, transaction_date, transaction_type, quantity, price)
      VALUES (?,?,?,?,?,?)`;
    db.query(
      sql,
      [portfolio_id, asset_id, transaction_date, transaction_type, quantity, price],
      (err, result) => {
        if (err) {
          return reject(err);
        }
        resolve({ insertId: result.insertId });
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
        if (err) {
          return reject(err);
        }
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
        if (err) {
          return reject(err);
        }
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
