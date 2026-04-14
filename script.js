/* ===== EXAMBLITZ SCRIPT.JS ===== */

// ===== SECTION NAVIGATION =====
function showSection(id) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    target.scrollIntoView({ behavior: 'instant' });
    window.scrollTo(0, 0);
  }
  // Update sidebar nav
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.section === id) link.classList.add('active');
  });
  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

// Sidebar nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    showSection(link.dataset.section);
  });
});

// ===== COLLAPSIBLE Q&A =====
function toggleQ(el) {
  el.classList.toggle('open');
  // Update progress when a question is opened
  updateProgress();
}

// ===== PROGRESS TRACKER =====
function updateProgress() {
  const total = document.querySelectorAll('.q-item').length;
  const opened = document.querySelectorAll('.q-item.open').length;
  const pct = total > 0 ? Math.round((opened / total) * 100) : 0;
  document.getElementById('progressBar').style.width = pct + '%';
  document.getElementById('progressText').textContent = opened + ' / ' + total + ' topics read';
}

// Initialize progress
updateProgress();

// ===== COUNTDOWN TIMER =====
function updateCountdown() {
  const now = new Date();
  const examStart = new Date('2026-04-16T10:30:00');
  const diff = examStart - now;

  if (diff <= 0) {
    document.getElementById('countdown-badge').textContent = '🎓 Exam Started!';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  document.getElementById('countdown-badge').textContent =
    `⏰ ${days}d ${hours}h ${mins}m to 1st exam`;
}

updateCountdown();
setInterval(updateCountdown, 60000);

// ===== DAYS TO EACH EXAM =====
function setExamDays() {
  const now = new Date();
  const exams = {
    'days-android': new Date('2026-04-16'),
    'days-netsec': new Date('2026-04-20'),
    'days-ai': new Date('2026-04-22'),
    'days-dm': new Date('2026-04-24')
  };

  Object.entries(exams).forEach(([id, date]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const diff = Math.ceil((date - now) / (1000 * 60 * 60 * 24));
    if (diff <= 0) {
      el.textContent = '✅ Done';
      el.style.color = 'var(--m2-color)';
    } else if (diff === 1) {
      el.textContent = '⚠️ Tomorrow!';
      el.style.color = 'var(--m4-color)';
    } else {
      el.textContent = diff + ' days left';
    }
  });
}

setExamDays();

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('examblitz-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('examblitz-theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
});

// ===== MOBILE SIDEBAR =====
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarClose = document.getElementById('sidebarClose');
const sidebar = document.getElementById('sidebar');

sidebarToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

sidebarClose.addEventListener('click', () => {
  sidebar.classList.remove('open');
});

// Close sidebar when clicking outside on mobile
document.getElementById('mainContent').addEventListener('click', () => {
  if (window.innerWidth <= 768) {
    sidebar.classList.remove('open');
  }
});

// ===== CHAPTER PILL SMOOTH SCROLL =====
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(pill.getAttribute('href'));
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  });
});

// ===== KEYBOARD SHORTCUT: ESC to go home =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') showSection('home');
});
