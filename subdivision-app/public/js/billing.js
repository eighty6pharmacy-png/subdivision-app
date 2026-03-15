// =============================================
// ADMIN BILLING JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterTable(btn.dataset.filter);
    });
  });

  // Search
  const searchInput = document.getElementById('billing-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const val = searchInput.value.toLowerCase();
      document.querySelectorAll('.billing-row').forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(val) ? '' : 'none';
      });
    });
  }

  // Generate dues button
  const genBtn = document.getElementById('generate-dues-btn');
  if (genBtn) {
    genBtn.addEventListener('click', () => {
      showToast('Monthly dues generated for all residents!', 'success');
    });
  }

  // Mark paid buttons
  document.querySelectorAll('.mark-paid-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const row = btn.closest('tr');
      const badge = row.querySelector('.badge');
      badge.className = 'badge badge-success';
      badge.textContent = 'Paid';
      btn.remove();
      showToast('Payment marked as confirmed.', 'success');
    });
  });

  // Export button
  const exportBtn = document.getElementById('export-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      showToast('Exporting billing report...', 'success');
    });
  }

  // Animate progress bar
  setTimeout(() => {
    const fill = document.querySelector('.progress-fill');
    if (fill) {
      fill.style.width = fill.dataset.value + '%';
    }
  }, 300);
});

function filterTable(filter) {
  document.querySelectorAll('.billing-row').forEach(row => {
    const status = row.dataset.status;
    if (!filter || filter === 'all') {
      row.style.display = '';
    } else {
      row.style.display = status === filter ? '' : 'none';
    }
  });
}
