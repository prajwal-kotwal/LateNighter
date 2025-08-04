// models/priceModel.js
const db = require('../config/db');

function getAllPrices() {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM PriceHistory', (err, results) => {
      if (err) {
        return reject(err);
      }
      resolve(results);
    });
  });
}

function createPrice({ asset_id, date, closing_price }) {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO PriceHistory (asset_id, date, closing_price)
      VALUES (?,?,?)`;
    db.query(sql, [asset_id, date, closing_price], (err, result) => {
      if (err) {
        return reject(err);
      }
      resolve({ insertId: result.insertId });
    });
  });
}

function updatePrice(id, { date, closing_price }) {
  return new Promise((resolve, reject) => {
    db.query(
      'UPDATE PriceHistory SET date = ?, closing_price = ? WHERE price_history_id = ?',
      [date, closing_price, id],
      (err, result) => {
        if (err) {
          return reject(err);
        }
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
        if (err) {
          return reject(err);
        }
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
