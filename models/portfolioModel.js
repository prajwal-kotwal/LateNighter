// models/portfolioModel.js
const db = require('../config/db');

function getPortfolio(portfolioId) {
  return new Promise((resolve, reject) => {
    // (1) Log the incoming portfolioId so you know exactly what’s being used
    console.log('getPortfolio() called with portfolioId =', portfolioId);

    const sql = `
      SELECT
        a.symbol,
        SUM(t.quantity)            AS quantity,
        ROUND(AVG(t.price), 2)     AS avg_price,
        ROUND(SUM(t.quantity * ph.closing_price), 2) AS market_value
      FROM \`Transaction\` t
      JOIN Asset a 
        ON a.asset_id = t.asset_id
      JOIN PriceHistory ph
        ON ph.asset_id = a.asset_id
       AND ph.date = (
         SELECT MAX(date)
         FROM PriceHistory
         WHERE asset_id = a.asset_id
       )
      WHERE t.portfolio_id = ?
      GROUP BY a.symbol
    `;

    db.query(sql, [portfolioId], (err, results) => {
      if (err) {
        console.error('Error in portfolioModel.getPortfolio:', err.message);
        return reject(err);
      }
      resolve(results);
    });
  });
}

module.exports = { getPortfolio };
