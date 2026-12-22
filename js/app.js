"use strict";
/* ============================================================
   Vertex Career Institute (VCI) — App Logic (part 1)
   Local storage demo data, no backend
   ============================================================ */
const KEYS = {
  students: 'vci_students',
  admins: 'vci_admins',
  courses: 'vci_courses',
  admissions: 'vci_admissions',
  contacts: 'vci_contacts'
};
function read(key) { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } }
function write(key, data) { localStorage.setItem(key, JSON.stringify(data)); }
function initStorage() {
  if (!localStorage.getItem(KEYS.admins)) {
    write(KEYS.admins, [{ id: 1, name: 'System Admin', email: 'admin@vci.com', password: 'admin123' }]);
  }
  if (!localStorage.getItem(KEYS.courses)) {
    write(KEYS.courses, [
      { id: 1, title: 'Full Stack Web Development', duration: '6 months', fee: '$800', category: 'Technology', description: 'Build modern websites with HTML, CSS, JavaScript, React, Node.js, and MongoDB.' },
      { id: 2, title: 'Data Science & Artificial Intelligence', duration: '8 months', fee: '$1,200', category: 'Technology', description: 'Master Python, statistics, machine learning, and AI model deployment.' },
      { id: 3, title: 'Graphic Design & UI/UX', duration: '4 months', fee: '$600', category: 'Design', description: 'Learn Photoshop, Illustrator, Figma, and user-centered design principles.' },
      { id: 4, title: 'Digital Marketing', duration: '3 months', fee: '$500', category: 'Marketing', description: 'SEO, SEM, social media marketing, content strategy, and analytics.' },
      { id: 5, title: 'Python Programming', duration: '4 months', fee: '$550', category: 'Technology', description: 'From fundamentals to advanced Python with automation and scripting projects.' },
      { id: 6, title: 'Android App Development', duration: '6 months', fee: '$900', category: 'Technology', description: 'Build native Android apps using Kotlin and Jetpack Compose.' }
    ]);
  }
  if (!localStorage.getItem(KEYS.students)) write(KEYS.students, []);
  if (!localStorage.getItem(KEYS.admissions)) write(KEYS.admissions, []);
  if (!localStorage.getItem(KEYS.contacts)) write(KEYS.contacts, []);
}
function showAlert(containerSelector, type, message) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  container.querySelectorAll('.alert').forEach((el) => el.remove());
  const alert = document.createElement('div');
  alert.className = `alert alert-${type} show`;
  alert.textContent = message;
  container.insertAdjacentElement('afterbegin', alert);
  setTimeout(() => { alert.classList.remove('show'); setTimeout(() => alert.remove(), 300); }, 5000);
}
function setNavActive() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-drawer .nav-links a').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === page) { a.classList.add('active'); } else { a.classList.remove('active'); }
  });
}
function closeDrawer() {
  const drawer = document.querySelector('.nav-drawer');
  const overlay = document.querySelector('.nav-overlay');
  if (drawer) drawer.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
}
let deferredInstallPrompt = null;
const installHint = document.getElementById('install-hint');
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; if (installHint) installHint.style.display = 'flex'; });
function installPWA() { if (!deferredInstallPrompt) return; deferredInstallPrompt.prompt(); deferredInstallPrompt.userChoice.then((choice) => { if (choice.outcome === 'accepted') { installHint.style.display = 'none'; } deferredInstallPrompt = null; }); }
function initSharedNav() {
  setNavActive();
  const toggle = document.querySelector('.nav-toggle');
  const drawer = document.querySelector('.nav-drawer');
  const overlay = document.querySelector('.nav-overlay');
  const closeBtn = document.querySelector('.nav-drawer-close');
  if (toggle && drawer) { toggle.addEventListener('click', () => { drawer.classList.toggle('open'); overlay.classList.toggle('open'); }); }
  if (closeBtn && drawer && overlay) { closeBtn.addEventListener('click', closeDrawer); }
  if (overlay && drawer) { overlay.addEventListener('click', closeDrawer); }
  document.querySelectorAll('.nav-drawer .nav-links a').forEach((a) => { a.addEventListener('click', closeDrawer); });
  const installBtn = document.getElementById('install-btn');
  if (installBtn) installBtn.addEventListener('click', installPWA);
}
function renderCourses(containerSelector, filters = {}) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const courses = read(KEYS.courses);
  let filtered = courses.filter((c) => {
    if (filters.q && !c.title.toLowerCase().includes(filters.q.toLowerCase())) return false;
    if (filters.category && c.category !== filters.category) return false;
    return true;
  });
  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-muted);">No courses found matching your criteria.</div>`;
    return;
  }
  container.innerHTML = filtered.map((c) => `
    <div class="card course-card">
      <div class="img-placeholder">${c.title}</div>
      <h3>${c.title}</h3>
      <p>${c.description}</p>
      <div class="course-footer">
        <div>
          <div class="price">${c.fee}</div>
          <div class="duration">${c.duration} • ${c.category}</div>
        </div>
        <a href="register.html?course=${encodeURIComponent(c.title)}" class="btn btn-primary btn-sm">Apply Now</a>
      </div>
    </div>
  `).join('');
}
function initCoursesPage() {
  const grid = document.querySelector('.course-grid');
  const searchInput = document.getElementById('course-search');
  const chips = document.querySelectorAll('.chip');
  if (!grid) return;
  let activeCategory = 'All';
  const render = () => {
    const q = searchInput ? searchInput.value.trim() : '';
    renderCourses('.course-grid', { q, category: activeCategory === 'All' ? undefined : activeCategory });
  };
  render();
  if (searchInput) searchInput.addEventListener('input', render);
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.dataset.category || 'All';
      render();
    });
  });
}
function initStudentRegistration() {
  const form = document.getElementById('register-form');
  if (!form) return;
  const urlParams = new URLSearchParams(location.search);
  const courseSelect = document.getElementById('reg-course');
  if (urlParams.get('course') && courseSelect) courseSelect.value = urlParams.get('course');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const dob = document.getElementById('reg-dob').value;
    const course = document.getElementById('reg-course').value;
    const password = document.getElementById('reg-password').value;
    if (!name || !email || !phone || !dob || !course || !password) { showAlert('.form-header', 'error', 'Please fill in all required fields.'); return; }
    const students = read(KEYS.students);
    if (students.some((s) => s.email === email)) { showAlert('.form-header', 'error', 'A student with this email already exists.'); return; }
    const student = { id: Date.now(), name, email, phone, dob, course, registeredAt: new Date().toISOString() };
    students.push(student);
    write(KEYS.students, students);
    form.reset();
    if (courseSelect) courseSelect.value = '';
    showAlert('.form-header', 'success', 'Registration successful! Your details are stored locally (demo).');
  });
}
function initAdmission() {
  const form = document.getElementById('admission-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('adm-name').value.trim();
    const email = document.getElementById('adm-email').value.trim();
    const phone = document.getElementById('adm-phone').value.trim();
    const course = document.getElementById('adm-course').value;
    const message = document.getElementById('adm-message').value.trim();
    if (!name || !email || !phone || !course) { showAlert('.form-header', 'error', 'Please fill in all required fields.'); return; }
    const admissions = read(KEYS.admissions);
    admissions.push({ id: Date.now(), name, email, phone, course, message, status: 'Pending', appliedAt: new Date().toISOString() });
    write(KEYS.admissions, admissions);
    form.reset();
    showAlert('.form-header', 'success', 'Your admission application has been submitted successfully.');
  });
}
function initContact() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('ct-name').value.trim();
    const email = document.getElementById('ct-email').value.trim();
    const subject = document.getElementById('ct-subject').value.trim();
    const message = document.getElementById('ct-message').value.trim();
    if (!name || !email || !subject || !message) { showAlert('.form-header', 'error', 'Please fill in all fields.'); return; }
    const contacts = read(KEYS.contacts);
    contacts.push({ id: Date.now(), name, email, subject, message, receivedAt: new Date().toISOString() });
    write(KEYS.contacts, contacts);
    form.reset();
    showAlert('.form-header', 'success', 'Thank you! Your message has been sent (demo).');
  });
}
function initAdminLogin() {
  const form = document.getElementById('admin-login-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('adm-email').value.trim();
    const password = document.getElementById('adm-password').value;
    const admins = read(KEYS.admins);
    const admin = admins.find((a) => a.email === email && a.password === password);
    if (!admin) { showAlert('.form-header', 'error', 'Invalid email or password.'); return; }
    localStorage.setItem('vci_admin_logged_in', 'true');
    localStorage.setItem('vci_admin_name', admin.name);
    location.href = 'admin-dashboard.html';
  });
}
function isAdminLoggedIn() { return localStorage.getItem('vci_admin_logged_in') === 'true'; }
function requireAdmin() { if (!isAdminLoggedIn()) { location.href = 'admin-login.html'; } }
function logout() { localStorage.removeItem('vci_admin_logged_in'); localStorage.removeItem('vci_admin_name'); location.href = 'index.html'; }
function initAdminDashboard() {
  requireAdmin();
  document.getElementById('admin-name').textContent = localStorage.getItem('vci_admin_name') || 'Admin';
  document.getElementById('btn-logout').addEventListener('click', logout);
  const students = read(KEYS.students);
  const courses = read(KEYS.courses);
  const admissions = read(KEYS.admissions);
  const contacts = read(KEYS.contacts);
  document.getElementById('stat-students').textContent = students.length;
  document.getElementById('stat-courses').textContent = courses.length;
  document.getElementById('stat-admissions').textContent = admissions.length;
  document.getElementById('stat-contacts').textContent = contacts.length;
  const tbody = document.getElementById('students-tbody');
  if (tbody) {
    if (students.length === 0) { tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color: var(--text-muted);">No students registered yet.</td></tr>'; }
    else { tbody.innerHTML = students.map((s) => `<tr><td>${s.name}</td><td>${s.email}</td><td>${s.phone}</td><td>${s.course}</td><td>${new Date(s.registeredAt).toLocaleDateString()}</td></tr>`).join(''); }
  }
  const admList = document.getElementById('admissions-list');
  if (admList) {
    if (admissions.length === 0) { admList.innerHTML = '<p style="color: var(--text-muted);">No admission applications yet.</p>'; }
    else { admList.innerHTML = admissions.slice().reverse().slice(0, 5).map((a) => `<div class="card" style="padding: 12px; display:flex; justify-content:space-between; align-items:center;"><div><div style="font-weight:700">${a.name}</div><div style="font-size:0.85rem; color:var(--text-muted)">${a.email} • ${a.course}</div></div><span class="badge" style="background:#fef3c7; color:#92400e">${a.status}</span></div>`).join(''); }
  }
  const coursesList = document.getElementById('courses-list');
  if (coursesList) {
    if (courses.length === 0) { coursesList.innerHTML = '<p style="color: var(--text-muted);">No courses available.</p>'; }
    else { coursesList.innerHTML = courses.map((c) => `<div class="card" style="padding: 12px; display:flex; justify-content:space-between; align-items:center;"><div><div style="font-weight:700">${c.title}</div><div style="font-size:0.85rem; color:var(--text-muted)">${c.duration} • ${c.fee}</div></div></div>`).join(''); }
  }
}
document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  initSharedNav();
  const page = location.pathname.split('/').pop() || 'index.html';
  if (page === 'index.html') renderCourses('#home-course-grid', {});
  if (page === 'courses.html') initCoursesPage();
  if (page === 'register.html') initStudentRegistration();
  if (page === 'admission.html') initAdmission();
  if (page === 'contact.html') initContact();
  if (page === 'admin-login.html') initAdminLogin();
  if (page === 'admin-dashboard.html') initAdminDashboard();
});