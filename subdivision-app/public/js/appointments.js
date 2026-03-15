// =============================================
// ADMIN APPOINTMENTS JS
// =============================================

let selectedDate = null;
let selectedSlot = null;
let currentMonth = 2; // March (0-indexed)
let currentYear = 2026;

const APPOINTMENTS = {
  '2026-03-12': ['9:00 AM', '10:00 AM', '2:00 PM'],
  '2026-03-15': ['11:00 AM'],
  '2026-03-18': ['9:00 AM', '3:00 PM'],
  '2026-03-20': ['10:00 AM', '1:00 PM', '4:00 PM'],
  '2026-03-25': ['9:00 AM'],
};

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

document.addEventListener('DOMContentLoaded', () => {
  renderCalendar();

  // New appointment modal
  const newApptBtn = document.getElementById('new-appt-btn');
  if (newApptBtn) {
    newApptBtn.addEventListener('click', () => openModal('appt-modal'));
  }

  // Calendar nav
  document.getElementById('cal-prev')?.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
  });

  document.getElementById('cal-next')?.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderCalendar();
  });

  // Time slots
  document.querySelectorAll('.slot:not(.taken)').forEach(slot => {
    slot.addEventListener('click', () => {
      document.querySelectorAll('.slot').forEach(s => {
        if (!s.classList.contains('taken')) s.classList.remove('selected');
      });
      slot.classList.add('selected');
      selectedSlot = slot.textContent.trim();
    });
  });

  // Confirm appointment form
  document.getElementById('confirm-appt-btn')?.addEventListener('click', () => {
    const name = document.getElementById('appt-name')?.value.trim();
    const type = document.getElementById('appt-type')?.value;
    const date = document.getElementById('appt-date')?.value;
    const time = document.getElementById('appt-time')?.value;
    if (!name || !type || !date || !time) {
      showToast('Please fill in all fields.', 'error');
      return;
    }
    closeModal('appt-modal');
    showToast(`Appointment booked for ${name} on ${date} at ${time}`, 'success');
    // Reset
    document.getElementById('appt-name').value = '';
    document.getElementById('appt-date').value = '';
  });

  // Action buttons on appt list
  document.querySelectorAll('.appt-confirm-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const row = btn.closest('.appt-item');
      const badge = row.querySelector('.badge');
      if (badge) {
        badge.className = 'badge badge-success';
        badge.textContent = 'Confirmed';
      }
      showToast('Appointment confirmed!', 'success');
    });
  });

  document.querySelectorAll('.appt-cancel-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const row = btn.closest('.appt-item');
      if (confirm('Cancel this appointment?')) {
        row.style.opacity = '0.4';
        const badge = row.querySelector('.badge');
        if (badge) {
          badge.className = 'badge badge-danger';
          badge.textContent = 'Cancelled';
        }
        showToast('Appointment cancelled.', 'error');
      }
    });
  });
});

function renderCalendar() {
  const grid = document.getElementById('cal-grid');
  const title = document.getElementById('cal-month-title');
  if (!grid || !title) return;

  title.textContent = `${MONTHS[currentMonth]} ${currentYear}`;

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const today = new Date();

  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let html = days.map(d => `<div class="cal-day-label">${d}</div>`).join('');

  // Padding
  for (let i = 0; i < firstDay; i++) {
    const prevDays = new Date(currentYear, currentMonth, 0).getDate();
    html += `<div class="cal-day other-month">${prevDays - firstDay + i + 1}</div>`;
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${currentYear}-${String(currentMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const isToday = today.getDate() === d && today.getMonth() === currentMonth && today.getFullYear() === currentYear;
    const hasAppt = APPOINTMENTS[dateStr];
    const classes = ['cal-day', isToday ? 'today' : '', hasAppt ? 'has-appt' : ''].filter(Boolean).join(' ');
    html += `<div class="${classes}" onclick="selectDate('${dateStr}', ${d})">${d}</div>`;
  }

  // Fill remaining
  const remaining = 42 - firstDay - daysInMonth;
  for (let i = 1; i <= remaining; i++) {
    html += `<div class="cal-day other-month">${i}</div>`;
  }

  grid.innerHTML = html;

  // Re-highlight selected
  if (selectedDate) {
    const sel = grid.querySelector(`[onclick*="${selectedDate}"]`);
    if (sel) sel.classList.add('selected');
  }
}

function selectDate(dateStr, day) {
  selectedDate = dateStr;
  // Remove selected from all
  document.querySelectorAll('.cal-day').forEach(d => {
    if (!d.classList.contains('today')) d.classList.remove('selected');
  });
  // Add selected
  const el = document.querySelector(`[onclick*="${dateStr}"]`);
  if (el) el.classList.add('selected');

  // Update sidebar
  const sideTitle = document.getElementById('appt-date-label');
  if (sideTitle) {
    sideTitle.textContent = `${MONTHS[currentMonth]} ${day}, ${currentYear}`;
  }

  // Show appointments for that date
  const apptForDate = APPOINTMENTS[dateStr] || [];
  const countEl = document.getElementById('appt-count');
  if (countEl) countEl.textContent = `${apptForDate.length} appointment${apptForDate.length !== 1 ? 's' : ''}`;
}
