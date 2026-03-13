// ─── MODAL OPEN / CLOSE ───
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

// ─── NOTIFICATION PREFERENCE ───
function toggleNotify(type) {
  ['SMS', 'WA', 'Both'].forEach(t => {
    document.getElementById('notify' + t).classList.toggle('selected', t === type);
  });
}

// ─── PHOTO UPLOAD ───
function handleImageUpload(input) {
  if (input.files && input.files[0]) {
    document.getElementById('uploadIcon').textContent = '✅';
  }
}

// ─── SUBMIT NEW LISTING ───
function submitListing() {
  const name = document.getElementById('formName').value.trim();
  const phone = document.getElementById('formPhone').value.trim();

  if (!name) {
    showToast('⚠️', 'Please enter produce name', 'Fill in the required fields to publish your listing.');
    return;
  }
  if (!phone) {
    showToast('⚠️', 'Please enter your mobile number', 'We need your number to send you buyer alerts.');
    return;
  }

  closeModal();

  setTimeout(() => {
    showToast('🎉', 'Listing Published!', `"${name}" is now live. You'll get SMS/WhatsApp alerts when buyers show interest.`);

    // Add new listing to top of array and re-render
    listings.unshift({
      id: Date.now(),
      name,
      regional: document.getElementById('formRegionalName').value || name,
      category: document.getElementById('formCategory').value || 'Other',
      state: document.getElementById('formState').value,
      price: parseInt(document.getElementById('formPrice').value) || 0,
      qty: parseInt(document.getElementById('formQty').value) || 0,
      unit: 'kg',
      farmer: 'You',
      location: document.getElementById('formState').value,
      emoji: '🌱',
      organic: false,
      bg: 'linear-gradient(160deg,#e8f5e8,#c8ecc8)',
      badge: 'new'
    });

    filterListings();
  }, 400);
}
