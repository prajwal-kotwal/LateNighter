// models/assetModel.js
const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

function getAllAssets() {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM Asset', (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

function createAsset({ symbol, name, asset_type }) {
  return new Promise((resolve, reject) => {
    const id = uuidv4();
    db.query(
      'INSERT INTO Asset (asset_id, symbol, name, asset_type) VALUES (?,?,?,?)',
      [id, symbol, name, asset_type],
      (err, result) => {
        if (err) return reject(err);
        resolve({ insertId: result.insertId, asset_id: id });
      }
    );
  });
}

function updateAsset(id, { name, asset_type }) {
  return new Promise((resolve, reject) => {
    db.query(
      'UPDATE Asset SET name = ?, asset_type = ? WHERE asset_id = ?',
      [name, asset_type, id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}

function deleteAsset(id) {
  return new Promise((resolve, reject) => {
    db.query(
      'DELETE FROM Asset WHERE asset_id = ?',
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}

module.exports = {
  getAllAssets,
  createAsset,
  updateAsset,
  deleteAsset
};
