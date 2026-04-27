/* =========================================================
   BrightMinds — jsFunctions.js
   Handles: Navbar toggle | Dark mode | Mobile dropdowns
========================================================= */

// ── Hamburger / Mobile Nav Toggle ───────────────────────
function initNavToggle() {
  const toggle = document.querySelector('.menu-toggle');
  const menu   = document.querySelector('nav ul');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    toggle.textContent = menu.classList.contains('open') ? '✕' : '☰';
  });

  // Close menu when a link is clicked
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.textContent = '☰';
    });
  });
}

// ── Dark Mode Toggle ─────────────────────────────────────
function initDarkMode() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  // Restore saved preference
  const saved = localStorage.getItem('brightminds-theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    btn.textContent = '☀️';
  }

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('brightminds-theme', 'light');
      btn.textContent = '🌙';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('brightminds-theme', 'dark');
      btn.textContent = '☀️';
    }
  });
}

// ── Mobile Dropdown Toggle ───────────────────────────────
function initMobileDropdowns() {
  const dropdowns = document.querySelectorAll('nav .dropdown > a');
  dropdowns.forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const menu = link.nextElementSibling;
        if (menu) {
          const isVisible = menu.style.display === 'flex';
          menu.style.display = isVisible ? 'none' : 'flex';
        }
      }
    });
  });
}

// ── Table Row Selection ──────────────────────────────────
function initTableSelection() {
  document.querySelectorAll('table tbody tr').forEach(row => {
    row.addEventListener('click', () => {
      document.querySelectorAll('table tbody tr').forEach(r => r.classList.remove('table-row-selected'));
      row.classList.add('table-row-selected');
    });
  });
}

// ── Init all on DOM ready ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  initDarkMode();
  initMobileDropdowns();
  initTableSelection();
});
