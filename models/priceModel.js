// models/priceModel.js
const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

function getAllPrices() {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM PriceHistory', (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

function createPrice({ asset_id, date, closing_price }) {
  return new Promise((resolve, reject) => {
    const id = uuidv4();
    db.query(
      'INSERT INTO PriceHistory (price_history_id, asset_id, date, closing_price) VALUES (?,?,?,?)',
      [id, asset_id, date, closing_price],
      (err, result) => {
        if (err) return reject(err);
        resolve({ insertId: result.insertId, price_history_id: id });
      }
    );
  });
}

function updatePrice(id, { date, closing_price }) {
  return new Promise((resolve, reject) => {
    db.query(
      'UPDATE PriceHistory SET date = ?, closing_price = ? WHERE price_history_id = ?',
      [date, closing_price, id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}

function deletePrice(id) {
  return new Promise((resolve, reject) => {
    db.query(
      'DELETE FROM PriceHistory WHERE price_history_id = ?',
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}

module.exports = {
  getAllPrices,
  createPrice,
  updatePrice,
  deletePrice
};
