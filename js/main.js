// ─── TOAST NOTIFICATION ───
function showToast(icon, title, body) {
  const toast = document.getElementById('toast');
  document.getElementById('toastIcon').textContent = icon;
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastBody').textContent = body;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ─── INIT ON PAGE LOAD ───
document.addEventListener('DOMContentLoaded', () => {
  renderListings(listings);
  renderFarmers();
});
