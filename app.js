// ========== APP STATE ==========
const state = {
  role: 'student', // 'student' or 'admin'
  currentScreen: 'splash',
  complaints: [
    { id: 'GRV-2026-001', category: 'food', title: 'Poor quality food served at dinner', desc: 'The food served at dinner on 25th April was stale and undercooked. Multiple students fell ill after consumption.', block: 'Block A', date: '2026-04-25', status: 'review', priority: 'high', anonymous: false, photo: null, timeline: [
      { status: 'Complaint Submitted', date: '25 Apr, 10:30 AM', note: '', done: true },
      { status: 'Under Review', date: '25 Apr, 2:15 PM', note: 'Assigned to Mess Committee', done: true },
      { status: 'Action Taken', date: '26 Apr, 9:00 AM', note: '', done: false },
      { status: 'Resolved', date: '', note: '', done: false }
    ]},
    { id: 'GRV-2026-002', category: 'water', title: 'No water supply in Block B', desc: 'There has been no water supply for the past 2 days in Block B. Students are unable to use washrooms properly.', block: 'Block B', date: '2026-04-24', status: 'action', priority: 'high', anonymous: false, photo: null, timeline: [
      { status: 'Complaint Submitted', date: '24 Apr, 8:00 AM', note: '', done: true },
      { status: 'Under Review', date: '24 Apr, 11:30 AM', note: 'Plumber dispatched', done: true },
      { status: 'Action Taken', date: '25 Apr, 3:00 PM', note: 'Pipeline repair in progress', done: true },
      { status: 'Resolved', date: '', note: '', done: false }
    ]},
    { id: 'GRV-2026-003', category: 'electricity', title: 'Frequent power cuts in Room 204', desc: 'Room 204 in Block C is experiencing frequent power outages during night hours affecting studies.', block: 'Block C', date: '2026-04-23', status: 'submitted', priority: 'normal', anonymous: true, photo: null, timeline: [
      { status: 'Complaint Submitted', date: '23 Apr, 7:45 PM', note: '', done: true },
      { status: 'Under Review', date: '', note: '', done: false },
      { status: 'Action Taken', date: '', note: '', done: false },
      { status: 'Resolved', date: '', note: '', done: false }
    ]},
    { id: 'GRV-2026-004', category: 'sanitation', title: 'Unclean washrooms in Block A', desc: 'Washrooms on the 3rd floor of Block A have not been cleaned for days. Very unhygienic conditions.', block: 'Block A', date: '2026-04-22', status: 'resolved', priority: 'normal', anonymous: false, photo: null, timeline: [
      { status: 'Complaint Submitted', date: '22 Apr, 6:30 AM', note: '', done: true },
      { status: 'Under Review', date: '22 Apr, 9:00 AM', note: 'Cleaning staff notified', done: true },
      { status: 'Action Taken', date: '22 Apr, 12:00 PM', note: 'Deep cleaning done', done: true },
      { status: 'Resolved', date: '22 Apr, 4:00 PM', note: 'Verified by warden', done: true }
    ]},
    { id: 'GRV-2026-005', category: 'security', title: 'Broken lock on main gate', desc: 'The main entrance gate lock of Block D has been broken for a week. Security concern for all residents.', block: 'Block D', date: '2026-04-21', status: 'review', priority: 'high', anonymous: false, photo: null, timeline: [
      { status: 'Complaint Submitted', date: '21 Apr, 5:00 PM', note: '', done: true },
      { status: 'Under Review', date: '22 Apr, 10:00 AM', note: 'Security team informed', done: true },
      { status: 'Action Taken', date: '', note: '', done: false },
      { status: 'Resolved', date: '', note: '', done: false }
    ]}
  ],
  selectedComplaint: null,
  adminFilter: 'all'
};

// ========== ICONS (SVG inline for category icons) ==========
const icons = {
  food: '🍽️', sanitation: '🧹', water: '💧', electricity: '⚡',
  infra: '🏗️', security: '🔒', medical: '🏥', harassment: '🚨', safety: '⚠️',
  back: '←', home: '🏠', track: '📋', emergency: '🚨', profile: '👤',
  camera: '📷', submit: '✓', check: '✔', clock: '🕐', send: '📤',
  filter: '🔍', star: '⭐', bell: '🔔', shield: '🛡️', anon: '🎭',
  complaint: '📝', chart: '📊', users: '👥', settings: '⚙️',
  close: '✕', add: '+', pin: '📍', calendar: '📅'
};

// ========== CATEGORY HELPERS ==========
const catLabels = {
  food: 'Food', sanitation: 'Sanitation', water: 'Water',
  electricity: 'Electricity', infra: 'Infrastructure', security: 'Security',
  medical: 'Medical', harassment: 'Harassment', safety: 'Safety'
};

const statusLabels = {
  submitted: 'Submitted', review: 'Under Review', action: 'Action Taken', resolved: 'Resolved'
};
const statusClass = {
  submitted: 'status-submitted', review: 'status-review', action: 'status-action', resolved: 'status-resolved'
};

// ========== NAVIGATION ==========
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById(screenId);
  if (screen) {
    screen.classList.add('active');
    state.currentScreen = screenId;
  }
  // Update bottom nav
  document.querySelectorAll('.bottom-nav .nav-item').forEach(n => n.classList.remove('active'));
  const activeNav = document.querySelector(`.bottom-nav .nav-item[data-screen="${screenId}"]`);
  if (activeNav) activeNav.classList.add('active');
  window.scrollTo(0, 0);
}

// ========== SPLASH AUTO-ADVANCE ==========
function initSplash() {
  setTimeout(() => showScreen('login'), 2500);
}

// ========== LOGIN ==========
function switchLoginTab(role) {
  state.role = role;
  document.querySelectorAll('.tab-switch button').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  const studentFields = document.getElementById('student-fields');
  const adminFields = document.getElementById('admin-fields');
  if (role === 'student') {
    studentFields.style.display = 'block';
    adminFields.style.display = 'none';
  } else {
    studentFields.style.display = 'none';
    adminFields.style.display = 'block';
  }
}

function handleLogin(e) {
  e.preventDefault();
  if (state.role === 'student') {
    showScreen('student-dashboard');
    document.getElementById('student-nav').style.display = 'flex';
    document.getElementById('admin-nav').style.display = 'none';
  } else {
    showScreen('admin-dashboard');
    document.getElementById('admin-nav').style.display = 'flex';
    document.getElementById('student-nav').style.display = 'none';
  }
}

// ========== RENDER STUDENT DASHBOARD ==========
function renderStudentDashboard() {
  const list = document.getElementById('recent-complaints');
  list.innerHTML = '';
  const recent = state.complaints.slice(0, 3);
  recent.forEach((c, i) => {
    list.innerHTML += createComplaintCard(c, i);
  });
}

function createComplaintCard(c) {
  return `
    <div class="complaint-card" onclick="viewComplaintDetail('${c.id}')">
      <div class="card-top">
        <span class="card-category cat-${c.category}">${icons[c.category]} ${catLabels[c.category]}</span>
        <span class="status-badge ${statusClass[c.status]}">${statusLabels[c.status]}</span>
      </div>
      <h3>${c.title}</h3>
      <div class="card-meta">
        <span>${icons.pin} ${c.block}</span>
        <span>${icons.calendar} ${c.date}</span>
        ${c.anonymous ? `<span>${icons.anon} Anonymous</span>` : ''}
      </div>
    </div>`;
}

// ========== COMPLAINT REGISTRATION ==========
function submitComplaint(e) {
  e.preventDefault();
  const cat = document.getElementById('comp-category').value;
  const desc = document.getElementById('comp-desc').value;
  const block = document.getElementById('comp-block').value;
  const anon = document.getElementById('anon-toggle').classList.contains('active');

  if (!cat || !desc || !block) {
    showToast('Please fill in all required fields', 'error');
    return;
  }

  const newId = `GRV-2026-${String(state.complaints.length + 1).padStart(3, '0')}`;
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  const timeStr = today.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const dateLabel = today.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });

  const newComplaint = {
    id: newId, category: cat, title: desc.substring(0, 50) + (desc.length > 50 ? '...' : ''),
    desc: desc, block: block, date: dateStr, status: 'submitted', priority: 'normal',
    anonymous: anon, photo: null,
    timeline: [
      { status: 'Complaint Submitted', date: `${dateLabel}, ${timeStr}`, note: '', done: true },
      { status: 'Under Review', date: '', note: '', done: false },
      { status: 'Action Taken', date: '', note: '', done: false },
      { status: 'Resolved', date: '', note: '', done: false }
    ]
  };

  state.complaints.unshift(newComplaint);
  showSuccessModal('Complaint Registered!', `Your complaint ID is <strong>${newId}</strong>. You can track its progress in the tracking section.`);
  document.getElementById('complaint-form').reset();
  document.getElementById('anon-toggle').classList.remove('active');
  document.getElementById('photo-preview').style.display = 'none';
  renderStudentDashboard();
  renderTrackingList();
}

// ========== EMERGENCY ==========
function submitEmergency(cat) {
  const catNames = { medical: 'Medical Emergency', harassment: 'Harassment Report', safety: 'Safety Risk' };
  const newId = `EMR-2026-${String(state.complaints.length + 1).padStart(3, '0')}`;
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  const timeStr = today.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const dateLabel = today.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });

  const newComplaint = {
    id: newId, category: cat, title: catNames[cat] + ' - Urgent',
    desc: `Emergency ${catNames[cat].toLowerCase()} reported. Requires immediate attention.`,
    block: 'Block A', date: dateStr, status: 'submitted', priority: 'high',
    anonymous: false, photo: null,
    timeline: [
      { status: 'Complaint Submitted', date: `${dateLabel}, ${timeStr}`, note: 'PRIORITY: HIGH', done: true },
      { status: 'Under Review', date: '', note: '', done: false },
      { status: 'Action Taken', date: '', note: '', done: false },
      { status: 'Resolved', date: '', note: '', done: false }
    ]
  };

  state.complaints.unshift(newComplaint);
  showSuccessModal('Emergency Reported!', `Emergency ID: <strong>${newId}</strong>. Authorities have been notified immediately. Help is on the way.`);
  renderStudentDashboard();
  renderTrackingList();
}

// ========== TRACKING ==========
function renderTrackingList() {
  const list = document.getElementById('tracking-list');
  if (!list) return;
  list.innerHTML = '';
  state.complaints.forEach(c => {
    list.innerHTML += createComplaintCard(c);
  });
}

function viewComplaintDetail(id) {
  state.selectedComplaint = state.complaints.find(c => c.id === id);
  if (!state.selectedComplaint) return;
  renderComplaintTimeline();
  showScreen(state.role === 'admin' ? 'admin-detail' : 'complaint-timeline');
}

function renderComplaintTimeline() {
  const c = state.selectedComplaint;
  if (!c) return;

  // Student timeline view
  const timelineEl = document.getElementById('timeline-content');
  if (timelineEl) {
    document.getElementById('timeline-title').textContent = c.title;
    document.getElementById('timeline-id').textContent = c.id;
    let html = '';
    c.timeline.forEach((t, i) => {
      const isCurrent = t.done && (i === c.timeline.length - 1 || !c.timeline[i + 1].done);
      const dotClass = t.done ? (isCurrent ? 'current' : 'done') : 'pending';
      const icon = t.done ? (isCurrent ? icons.clock : icons.check) : '○';
      html += `
        <div class="timeline-item">
          <div class="timeline-dot ${dotClass}">${icon}</div>
          <div class="timeline-content">
            <h4>${t.status}</h4>
            <p>${t.date || 'Pending'}</p>
            ${t.note ? `<div class="timeline-note">${t.note}</div>` : ''}
          </div>
        </div>`;
    });
    timelineEl.innerHTML = html;
  }

  // Admin detail view
  const adminDetail = document.getElementById('admin-detail-content');
  if (adminDetail) {
    document.getElementById('admin-detail-title').textContent = c.title;
    document.getElementById('admin-detail-id').textContent = c.id;
    document.getElementById('admin-detail-desc').textContent = c.desc;
    document.getElementById('admin-detail-category').textContent = catLabels[c.category] || c.category;
    document.getElementById('admin-detail-block').textContent = c.block;
    document.getElementById('admin-detail-date').textContent = c.date;
    document.getElementById('admin-detail-priority').textContent = c.priority === 'high' ? '🔴 High' : '🔵 Normal';
    document.getElementById('admin-detail-status').value = c.status;
    document.getElementById('admin-detail-anon').textContent = c.anonymous ? 'Yes' : 'No';
  }
}

// ========== ADMIN ==========
function renderAdminDashboard() {
  const total = state.complaints.length;
  const pending = state.complaints.filter(c => c.status !== 'resolved').length;
  const resolved = state.complaints.filter(c => c.status === 'resolved').length;
  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-pending').textContent = pending;
  document.getElementById('stat-resolved').textContent = resolved;
  renderAdminComplaints();
}

function renderAdminComplaints() {
  const list = document.getElementById('admin-complaints-list');
  if (!list) return;
  let filtered = state.complaints;
  if (state.adminFilter !== 'all') {
    filtered = filtered.filter(c => c.category === state.adminFilter || c.status === state.adminFilter || c.priority === state.adminFilter);
  }
  list.innerHTML = '';
  filtered.forEach(c => {
    list.innerHTML += `
      <div class="admin-complaint-card" onclick="viewComplaintDetail('${c.id}')">
        <div class="acc-top">
          <span class="acc-id">${c.id}</span>
          <span class="status-badge ${statusClass[c.status]}">${statusLabels[c.status]}</span>
        </div>
        <h3>${c.title}</h3>
        <div class="acc-meta">
          <span class="card-category cat-${c.category}">${icons[c.category]} ${catLabels[c.category] || c.category}</span>
          <span class="${c.priority === 'high' ? 'priority-high' : 'priority-normal'}">${c.priority === 'high' ? '🔴 HIGH' : '🔵 NORMAL'}</span>
          <span style="font-size:12px;color:var(--text-secondary)">${icons.pin} ${c.block}</span>
          ${c.anonymous ? `<span style="font-size:12px;color:#7B1FA2">${icons.anon} Anonymous</span>` : ''}
        </div>
      </div>`;
  });
}

function setAdminFilter(filter) {
  state.adminFilter = filter;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  event.target.classList.add('active');
  renderAdminComplaints();
}

function updateComplaintStatus() {
  const newStatus = document.getElementById('admin-detail-status').value;
  const remarks = document.getElementById('admin-remarks').value;
  if (!state.selectedComplaint) return;

  state.selectedComplaint.status = newStatus;
  const statusIndex = { submitted: 0, review: 1, action: 2, resolved: 3 };
  const idx = statusIndex[newStatus];
  const today = new Date();
  const timeStr = today.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const dateLabel = today.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });

  for (let i = 0; i <= idx; i++) {
    state.selectedComplaint.timeline[i].done = true;
    if (!state.selectedComplaint.timeline[i].date) {
      state.selectedComplaint.timeline[i].date = `${dateLabel}, ${timeStr}`;
    }
  }
  if (remarks) {
    state.selectedComplaint.timeline[idx].note = remarks;
  }

  showToast('Status updated successfully!', 'success');
  renderAdminDashboard();
  document.getElementById('admin-remarks').value = '';
}

function markResolved() {
  if (!state.selectedComplaint) return;
  document.getElementById('admin-detail-status').value = 'resolved';
  updateComplaintStatus();
  showToast('Complaint marked as Resolved ✔', 'success');
}

// ========== PHOTO UPLOAD SIMULATION ==========
function triggerPhotoUpload() {
  // Open file selector (camera or file)
  const fileInput = document.getElementById('photo-input');
  if (fileInput) fileInput.click();
}

function handlePhotoChange(event) {
  const file = event.target.files[0];
  if (!file) return;
  const preview = document.getElementById('photo-preview');
  const img = document.getElementById('photo-preview-img');
  const reader = new FileReader();
  reader.onload = e => {
    img.src = e.target.result;
    preview.style.display = 'block';
    showToast('Photo attached successfully', 'info');
  };
  reader.readAsDataURL(file);
}

function removePhoto() {
  document.getElementById('photo-preview').style.display = 'none';
  document.getElementById('photo-preview-img').src = '';
  const fileInput = document.getElementById('photo-input');
  if (fileInput) fileInput.value = '';
}

// ========== ANONYMOUS TOGGLE ==========
function toggleAnonymous() {
  const toggle = document.getElementById('anon-toggle');
  toggle.classList.toggle('active');
  if (toggle.classList.contains('active')) {
    showToast('Anonymous mode enabled — your identity will be hidden', 'info');
  }
}

// ========== UI HELPERS ==========
function showSuccessModal(title, message) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-message').innerHTML = message;
  document.getElementById('success-modal').classList.add('show');
}

function closeModal() {
  document.getElementById('success-modal').classList.remove('show');
}

function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========== BUTTON RIPPLE ==========
document.addEventListener('click', function(e) {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  const rect = btn.getBoundingClientRect();
  ripple.style.width = ripple.style.height = Math.max(rect.width, rect.height) + 'px';
  ripple.style.left = (e.clientX - rect.left - Math.max(rect.width, rect.height) / 2) + 'px';
  ripple.style.top = (e.clientY - rect.top - Math.max(rect.width, rect.height) / 2) + 'px';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

// ========== LOGOUT ==========
function logout() {
  document.getElementById('student-nav').style.display = 'none';
  document.getElementById('admin-nav').style.display = 'none';
  showScreen('login');
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  initSplash();
  renderStudentDashboard();
  renderTrackingList();
  renderAdminDashboard();
});
