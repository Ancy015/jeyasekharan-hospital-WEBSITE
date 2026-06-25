// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 60) {
    nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile nav if open
      const navCollapse = document.getElementById('navMenu');
      if (navCollapse && navCollapse.classList.contains('show')) {
        new bootstrap.Collapse(navCollapse).hide();
      }
    }
  });
});

// ===== STATS COUNTER ANIMATION =====
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num[data-target]');
      nums.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        animateCounter(el, target);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);

// ===== APPOINTMENT FORM VALIDATION =====
function submitForm() {
  let valid = true;

  const name = document.getElementById('patientName');
  const nameErr = document.getElementById('nameErr');
  if (!name.value.trim() || name.value.trim().length < 2) {
    nameErr.textContent = 'Please enter your full name.';
    name.classList.add('is-invalid');
    valid = false;
  } else {
    nameErr.textContent = '';
    name.classList.remove('is-invalid');
  }

  const phone = document.getElementById('patientPhone');
  const phoneErr = document.getElementById('phoneErr');
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(phone.value.trim())) {
    phoneErr.textContent = 'Enter a valid 10-digit Indian mobile number.';
    phone.classList.add('is-invalid');
    valid = false;
  } else {
    phoneErr.textContent = '';
    phone.classList.remove('is-invalid');
  }

  const email = document.getElementById('patientEmail');
  const emailErr = document.getElementById('emailErr');
  const emailVal = email.value.trim();
  if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    emailErr.textContent = 'Please enter a valid email address.';
    email.classList.add('is-invalid');
    valid = false;
  } else {
    emailErr.textContent = '';
    email.classList.remove('is-invalid');
  }

  const date = document.getElementById('appointDate');
  const dateErr = document.getElementById('dateErr');
  const today = new Date().toISOString().split('T')[0];
  if (!date.value || date.value < today) {
    dateErr.textContent = 'Please select a valid future date.';
    date.classList.add('is-invalid');
    valid = false;
  } else {
    dateErr.textContent = '';
    date.classList.remove('is-invalid');
  }

  const dept = document.getElementById('department');
  const deptErr = document.getElementById('deptErr');
  if (!dept.value) {
    deptErr.textContent = 'Please select a department.';
    dept.classList.add('is-invalid');
    valid = false;
  } else {
    deptErr.textContent = '';
    dept.classList.remove('is-invalid');
  }

  if (valid) {
    const successDiv = document.getElementById('formSuccess');
    successDiv.classList.remove('d-none');
    // Reset form
    ['patientName','patientPhone','patientEmail','appointDate','patientAge','patientMsg'].forEach(id => {
      document.getElementById(id).value = '';
    });
    document.getElementById('department').value = '';
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // Hide success message after 6 seconds
    setTimeout(() => successDiv.classList.add('d-none'), 6000);
  }
}

// ===== SCROLL REVEAL ANIMATION =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .doctor-card, .testimonial-card, .why-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

// ===== SET MIN DATE FOR APPOINTMENT =====
window.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('appointDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
});