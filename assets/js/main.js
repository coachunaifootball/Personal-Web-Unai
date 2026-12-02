/**
 * Main Interactive Scripts for Unai Cerezo Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      if (isOpen) {
        mobileMenu.classList.add('hidden');
      } else {
        mobileMenu.classList.remove('hidden');
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 3. Experience / Timeline Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const experienceCards = document.querySelectorAll('.experience-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active style
      filterBtns.forEach(b => b.classList.remove('active', 'bg-blue-600', 'text-white'));
      filterBtns.forEach(b => b.classList.add('bg-slate-800/80', 'text-slate-300'));

      btn.classList.add('active', 'bg-blue-600', 'text-white');
      btn.classList.remove('bg-slate-800/80', 'text-slate-300');

      const filterValue = btn.getAttribute('data-filter');

      experienceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category.includes(filterValue)) {
          card.style.display = 'block';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease';
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. Copy to Clipboard Utility (Email / Phone)
  const copyButtons = document.querySelectorAll('[data-copy]');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      const tooltip = btn.querySelector('.copy-tooltip');
      const originalText = tooltip ? tooltip.innerText : '';

      try {
        await navigator.clipboard.writeText(textToCopy);
        if (tooltip) {
          tooltip.innerText = '¡Copiado!';
          tooltip.classList.add('text-emerald-400');
          setTimeout(() => {
            tooltip.innerText = originalText;
            tooltip.classList.remove('text-emerald-400');
          }, 2000);
        }
      } catch (err) {
        console.error('Error al copiar:', err);
      }
    });
  });

  // 5. Contact Form Handler (Netlify AJAX with friendly feedback)
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const formError = document.getElementById('form-error');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      // If deployed on Netlify, we can submit natively or via fetch
      // If submitted via fetch:
      const formData = new FormData(contactForm);
      const isNetlify = window.location.hostname.includes('netlify.app') || window.location.hostname.includes('unai');

      if (isNetlify) {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Enviando...';

        try {
          const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString()
          });

          if (response.ok) {
            contactForm.reset();
            if (formSuccess) formSuccess.classList.remove('hidden');
            if (formError) formError.classList.add('hidden');
          } else {
            throw new Error('Error al enviar el formulario');
          }
        } catch (error) {
          if (formError) formError.classList.remove('hidden');
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnContent;
          if (window.lucide) window.lucide.createIcons();
        }
      }
      // On local preview without netlify server, let default or show demo alert
      else {
        e.preventDefault();
        if (formSuccess) {
          formSuccess.classList.remove('hidden');
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        contactForm.reset();
      }
    });
  }

  // 6. Current Year in Footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 7. Navbar backdrop blur on scroll
  const navbar = document.getElementById('main-navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('bg-slate-950/90', 'shadow-lg', 'shadow-black/20');
      navbar.classList.remove('bg-transparent');
    } else {
      navbar.classList.remove('bg-slate-950/90', 'shadow-lg', 'shadow-black/20');
      navbar.classList.add('bg-transparent');
    }
  });
});
