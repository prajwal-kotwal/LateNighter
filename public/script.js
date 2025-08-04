const API = 'http://localhost:3000';
async function api(path, opts = {}) {
  const res = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts
  });
  if (!res.ok) throw new Error(res.statusText);
  return res.status === 204 ? null : res.json();
}

// Populate the existing assets dropdown
async function loadAssetOptions() {
  const assets = await api('/assets');
  const sel    = document.getElementById('assetSelect');
  sel.innerHTML = '<option value="">– select symbol (or leave blank) –</option>';
  assets.forEach(a => {
    const opt = document.createElement('option');
    opt.value = a.asset_id;
    opt.textContent = `${a.symbol} (${a.name})`;
    sel.appendChild(opt);
  });
}

// Buy form handler
document.getElementById('buyForm').onsubmit = async e => {
  e.preventDefault();
  const f = e.target;

  let assetId = f.asset_id.value;
  // if no existing asset chosen, create it
  if (!assetId) {
    const symbol     = f.symbol.value.trim().toUpperCase();
    const name       = f.name.value.trim();
    const asset_type = f.asset_type.value.trim();

    if (!symbol || !name || !asset_type) {
      return alert('To add a new asset you must fill symbol, name, and type.');
    }
    const { asset_id } = await api('/assets', {
      method: 'POST',
      body: JSON.stringify({ symbol, name, asset_type })
    });
    assetId = asset_id;
  }

  // Now log the purchase as a transaction
  const payload = {
    portfolio_id:     1,
    asset_id:         +assetId,
    transaction_date: f.transaction_date.value,
    transaction_type: 'buy',
    quantity:         +f.quantity.value,
    price:            +f.price.value
  };
  await api('/transactions', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  // reset form and reload dropdown & chart
  f.reset();
  f.transaction_date.value = new Date().toISOString().slice(0,10);
  await loadAssetOptions();
  loadPortfolio();
};

// Auto-fill the date on load
document.getElementById('buyDate').value = new Date().toISOString().slice(0,10);

// Portfolio chart (unchanged)
let chart = null;
async function loadPortfolio() {
  const data   = await api('/portfolio');
  const labels = data.map(r => r.symbol);
  const values = data.map(r => r.market_value);
  const ctx    = document.getElementById('portfolioChart').getContext('2d');
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: [{ label:'Market Value', data: values }] },
    options:{ scales:{ y:{ beginAtZero:true } } }
  });
}
document.getElementById('loadPortfolio').onclick = loadPortfolio;

// initial setup
loadAssetOptions();
loadPortfolio();
