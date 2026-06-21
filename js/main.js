// ============================================
// Ask2Learn - Environmental Science ESCI-201
// Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ── ACCORDION ──
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      const icon = header.querySelector('.accordion-icon');
      const isOpen = body.classList.contains('open');
      // Close all
      document.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
      document.querySelectorAll('.accordion-icon').forEach(i => i.classList.remove('rotated'));
      // Open clicked
      if (!isOpen) {
        body.classList.add('open');
        icon && icon.classList.add('rotated');
      }
    });
  });

  // ── ACTIVE NAV ──
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── SEARCH (for MCQ / Q pages) ──
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase().trim();
      document.querySelectorAll('.searchable-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(q) ? '' : 'none';
      });
      // Update count
      const countEl = document.getElementById('searchCount');
      if (countEl) {
        const visible = document.querySelectorAll('.searchable-item:not([style*="none"])').length;
        countEl.textContent = visible;
      }
    });
  }

  // ── MCQ REVEAL ANSWER ──
  document.querySelectorAll('.mcq-reveal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.mcq-card');
      const options = card.querySelectorAll('.mcq-option');
      const answer = parseInt(btn.dataset.answer);
      options.forEach((opt, idx) => {
        if (idx === answer) opt.classList.add('correct');
      });
      btn.style.display = 'none';
    });
  });

  // ── FADE-UP ON SCROLL ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.card, .question-card, .mcq-card, .diagram-box').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });

  // ── COPY TO CLIPBOARD ──
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.closest('.card').querySelector('.q-answer, .q-text')?.textContent || '';
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = '✓ Copied!';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      });
    });
  });

  // ── MOBILE NAV TOGGLE ──
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
  }

  // ── THEME / PROGRESS TRACKER (localStorage) ──
  const studiedItems = JSON.parse(localStorage.getItem('a2l_studied') || '[]');

  document.querySelectorAll('.mark-studied').forEach(btn => {
    const id = btn.dataset.id;
    if (studiedItems.includes(id)) {
      btn.textContent = '✓ Studied';
      btn.classList.add('btn-ghost');
      btn.classList.remove('btn-primary');
    }
    btn.addEventListener('click', () => {
      if (!studiedItems.includes(id)) {
        studiedItems.push(id);
        localStorage.setItem('a2l_studied', JSON.stringify(studiedItems));
        btn.textContent = '✓ Studied';
        btn.classList.add('btn-ghost');
        btn.classList.remove('btn-primary');
      }
    });
  });

  // ── YEAR BADGE ──
  const yr = document.getElementById('yearBadge');
  if (yr) yr.textContent = new Date().getFullYear();

});
