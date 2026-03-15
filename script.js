/* ========================================
   Pride Premier Bengaluru – JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Hero Carousel ────────────────────────────────
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  let currentSlide = 0;
  let autoplayTimer;

  const captions = [
    { title: 'Welcome to Pride Premier Bengaluru', sub: 'Where convenience meets luxury on Richmond Road' },
    { title: 'Experience Unmatched Elegance', sub: 'Step into our grand lobby and feel at home' },
    { title: 'Luxurious Rooms & Suites', sub: 'Relish your stay in our world-class rooms' },
    { title: 'Aadhya Wellness Spa', sub: 'Pamper yourself with rejuvenating spa treatments' },
    { title: 'Exquisite Fine Dining', sub: 'Savor culinary delights at our renowned restaurants' },
  ];

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    // Update caption
    const captionEl = document.getElementById('heroCaption');
    if (captionEl && captions[currentSlide]) {
      captionEl.querySelector('h1').textContent = captions[currentSlide].title;
      captionEl.querySelector('p').textContent = captions[currentSlide].sub;
      captionEl.style.animation = 'none';
      captionEl.offsetHeight; // trigger reflow
      captionEl.style.animation = 'fadeInUp 1s ease forwards';
    }
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  prevBtn?.addEventListener('click', () => { prevSlide(); resetAutoplay(); });
  nextBtn?.addEventListener('click', () => { nextSlide(); resetAutoplay(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.index));
      resetAutoplay();
    });
  });

  startAutoplay();

  // ─── Sticky Header ────────────────────────────────
  const header = document.getElementById('siteHeader');

  function handleScroll() {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top button
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ─── Mobile Navigation ────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('mobile-open');
  });

  // Close mobile nav on link click
  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('mobile-open');
    });
  });

  // ─── Scroll Animations (Intersection Observer) ───
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => observer.observe(el));

  // ─── Smooth Scroll for Anchor Links ───────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const offset = 70;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── Back to Top ──────────────────────────────────
  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── Set Default Dates in Booking Form ────────────
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const checkInInput = document.getElementById('checkIn');
  const checkOutInput = document.getElementById('checkOut');

  if (checkInInput) {
    checkInInput.value = formatDate(today);
    checkInInput.min = formatDate(today);
  }
  if (checkOutInput) {
    checkOutInput.value = formatDate(tomorrow);
    checkOutInput.min = formatDate(tomorrow);
  }

  // Sync checkout min date when checkin changes
  checkInInput?.addEventListener('change', () => {
    const ciDate = new Date(checkInInput.value);
    const minCo = new Date(ciDate);
    minCo.setDate(ciDate.getDate() + 1);
    checkOutInput.min = formatDate(minCo);
    if (new Date(checkOutInput.value) <= ciDate) {
      checkOutInput.value = formatDate(minCo);
    }
  });

});

// ─── Helper: Format Date ──────────────────────────
function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// ─── Booking Modal ────────────────────────────────
function openBookingModal() {
  document.getElementById('bookingModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  document.getElementById('bookingModal').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modalClose')?.addEventListener('click', closeBookingModal);
document.getElementById('bookingModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeBookingModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeBookingModal();
});

function handleBooking(e) {
  e.preventDefault();
  const ci = document.getElementById('checkIn').value;
  const co = document.getElementById('checkOut').value;
  const adults = document.getElementById('adults').value;
  const children = document.getElementById('children').value;
  const room = document.getElementById('roomType').value;

  // Save the booked room type to localStorage
  const bookedRooms = JSON.parse(localStorage.getItem('bookedRooms') || '[]');
  if (!bookedRooms.includes(room)) {
    bookedRooms.push(room);
  }
  localStorage.setItem('bookedRooms', JSON.stringify(bookedRooms));

  // Update the UI immediately
  updateBookedStatus();

  // Redirect to the booking status page with query parameters
  const redirectUrl = `booking-status.html?checkIn=${ci}&checkOut=${co}&adults=${adults}&children=${children}&roomType=${room}`;
  window.location.href = redirectUrl;
}

// Function to update the booking status on room cards
function updateBookedStatus() {
  const bookedRooms = JSON.parse(localStorage.getItem('bookedRooms') || '[]');
  
  document.querySelectorAll('.room-card').forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase().replace(/ /g, '-');
    let roomType = '';
    
    if (title.includes('deluxe-king')) roomType = 'deluxe-king';
    else if (title.includes('superior-king')) roomType = 'superior-king';
    else if (title.includes('suites')) roomType = 'suite';
    
    if (bookedRooms.includes(roomType)) {
      // Check if already showing 'Booked'
      if (!card.querySelector('.booked-status')) {
        const bookBtn = card.querySelector('.btn-outline');
        if (bookBtn) bookBtn.style.display = 'none'; // Hide book now button
        
        const statusMsg = document.createElement('div');
        statusMsg.className = 'booked-status';
        statusMsg.innerHTML = '<strong>Booked</strong> <i class="fas fa-check-circle"></i>';
        statusMsg.style.color = '#28a745';
        statusMsg.style.fontWeight = 'bold';
        statusMsg.style.marginTop = '15px';
        statusMsg.style.fontSize = '1.1rem';
        statusMsg.style.display = 'inline-block';
        card.querySelector('.room-card-body').appendChild(statusMsg);
      }
    }
  });
}

// Call on load
updateBookedStatus();
