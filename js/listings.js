// ─── STATE ───
let activeChipFilter = '';

// ─── RENDER LISTINGS ───
function renderListings(data) {
  const grid = document.getElementById('listingsGrid');

  if (data.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--bark)">
      <div style="font-size:3rem;margin-bottom:1rem">🌾</div>
      <div style="font-weight:600">No produce found</div>
      <div style="font-size:0.82rem;margin-top:4px">Try adjusting your filters</div>
    </div>`;
    return;
  }

  grid.innerHTML = data.map((l, i) => `
    <div class="listing-card" style="animation-delay:${i * 0.06}s">
      <div class="card-image" style="background:${l.bg}">
        ${l.image ? `<img src="${l.image}" alt="${l.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px">` : `<span style="position:relative;z-index:1;font-size:4rem">${l.emoji}</span>`}
        ${l.badge ? `<div class="card-badge ${l.badge}">${l.badge === 'organic' ? '🌿 Organic' : '✨ New'}</div>` : ''}
      </div>
      <div class="card-body">
        <div class="card-category">${l.category}</div>
        <div class="card-title">${l.name}</div>
        <div class="card-title-regional">${l.regional}</div>
        <div class="card-meta">
          <div><span class="card-price">₹${l.price}</span> <span class="card-unit">/ ${l.unit}</span></div>
          <div class="card-qty">📦 ${l.qty} ${l.unit} avail.</div>
        </div>
        <div class="card-farmer">
          <div class="farmer-avatar">${l.emoji}</div>
          <div class="farmer-info">
            <div class="farmer-name">👤 ${l.farmer}</div>
            <div class="farmer-location">📍 ${l.location}, ${l.state}</div>
          </div>
        </div>
        <div class="card-actions">
          <button class="btn-interest" onclick="expressInterest('${l.name}','${l.farmer}')">🙋 I'm Interested</button>
          <button class="btn-whatsapp" onclick="waContact('${l.farmer}','${l.name}')" title="WhatsApp">💬</button>
          <button class="btn-sms" onclick="smsContact('${l.farmer}','${l.name}')" title="SMS">📟</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ─── RENDER FARMERS ───
function renderFarmers() {
  document.getElementById('farmersRow').innerHTML = farmers.map(f => `
    <div class="farmer-card">
      <div class="farmer-avatar-lg">${f.emoji}</div>
      <div class="farmer-card-name">${f.name}</div>
      <div class="farmer-card-loc">📍 ${f.location}</div>
      <div class="farmer-card-produces">
        ${f.produces.map(p => `<span class="produce-tag">${p}</span>`).join('')}
      </div>
      <div class="farmer-card-rating">${f.rating}</div>
    </div>
  `).join('');
}

// ─── FILTER ───
function filterListings() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  const state = document.getElementById('stateFilter').value;
  const cat = document.getElementById('categoryFilter').value;

  const filtered = listings.filter(l => {
    const matchQ = !q ||
      l.name.toLowerCase().includes(q) ||
      l.farmer.toLowerCase().includes(q) ||
      l.location.toLowerCase().includes(q) ||
      l.regional.toLowerCase().includes(q);
    const matchState = !state || l.state === state;
    const matchCat = !cat || l.category === cat;
    const matchChip = !activeChipFilter ||
      (activeChipFilter === 'organic' ? l.organic : l.category === activeChipFilter);
    return matchQ && matchState && matchCat && matchChip;
  });

  renderListings(filtered);
}

// ─── CHIP FILTER ───
function setChip(el, val) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  activeChipFilter = val;
  filterListings();
}

// ─── CONTACT ACTIONS ───
function expressInterest(produce, farmer) {
  showToast('📩', 'Interest Sent!', `${farmer} will be notified via SMS that you're interested in ${produce}.`);
}

function waContact(farmer, produce) {
  const msg = encodeURIComponent(`Hi! I found your listing for ${produce} on Local Connect. I'm interested in buying. Please let me know the details.`);
  window.open(`https://wa.me/?text=${msg}`, '_blank');
}

function smsContact(farmer, produce) {
  showToast('📟', 'SMS Notification Sent', `${farmer} will receive an SMS alert about your interest in ${produce}.`);
}
