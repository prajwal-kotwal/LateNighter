// controllers/assetsController.js
const Asset = require('../models/assetModel');

exports.getAll = async (req, res) => {
  try {
    const rows = await Asset.getAllAssets();
    res.status(200).json(rows);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.create = async (req, res) => {
  try {
    const result = await Asset.createAsset(req.body);
    res.status(201).json({ asset_id: result.asset_id });
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to create asset' });
  }
};

exports.update = async (req, res) => {
  try {
    await Asset.updateAsset(req.params.id, req.body);
    res.sendStatus(204);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to update asset' });
  }
};

exports.remove = async (req, res) => {
  try {
    await Asset.deleteAsset(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    console.error('DB error', err.message);
    res.status(500).json({ error: 'Failed to delete asset' });
  }
};
