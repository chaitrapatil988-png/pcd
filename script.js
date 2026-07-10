function showDashView(name, navEl){
  const views = document.querySelectorAll('.dash-view');
  if (views.length > 0) {
    views.forEach(v => v.classList.remove('active'));
    const targetView = document.getElementById('dv-' + name);
    if (targetView) targetView.classList.add('active');
    
    document.querySelectorAll('.dash-nav-item[data-target]').forEach(i => i.classList.remove('active'));
    if(navEl) navEl.classList.add('active');
    const dashMain = document.querySelector('.dash-main');
    if (dashMain) dashMain.scrollTo(0,0);
    window.scrollTo(0,0);
  }
}
window.showDashView = showDashView;

function pickSlot(btn){
  document.querySelectorAll('#slot-picker .slot-pick-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function handleBooking(e){
  e.preventDefault();
  const service = document.getElementById('book-service').value;
  const date = document.getElementById('book-date').value;
  const selected = document.querySelector('#slot-picker .slot-pick-btn.selected');
  const successBox = document.getElementById('booking-success');
  if(!date || !selected){
    if(successBox) successBox.classList.remove('show');
    return false;
  }
  const d = new Date(date + 'T00:00:00');
  const day = String(d.getDate()).padStart(2,'0');
  const month = d.toLocaleString('en-US',{month:'short'});
  const row = document.createElement('div');
  row.className = 'appt-row';
  row.innerHTML =
    '<div class="appt-date"><span class="d">' + day + '</span><span class="m">' + month + '</span></div>' +
    '<div class="appt-info"><div class="t">' + service + '</div><div class="s">' + selected.textContent + ' · Requested</div></div>' +
    '<span class="badge upcoming">Upcoming</span>';
  const list = document.getElementById('appt-list');
  if(list) list.prepend(row);
  if(successBox) successBox.classList.add('show');
  e.target.reset();
  document.querySelectorAll('#slot-picker .slot-pick-btn').forEach(b => b.classList.remove('selected'));
  return false;
}

function handleProfileSave(e){
  e.preventDefault();
  const box = document.getElementById('profile-success');
  if(box) {
    box.classList.add('show');
    setTimeout(()=>box.classList.remove('show'), 2000);
  }
  return false;
}

function handleNewsletter(e){
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = 'Subscribed ✓';
  e.target.querySelector('input').value = '';
  setTimeout(() => { btn.textContent = 'Subscribe'; }, 2000);
  return false;
}

function handleForgot(e){
  e.preventDefault();
  const email = document.getElementById('forgot-email').value.trim();
  if(!email) return false;
  const box = document.getElementById('forgot-success');
  if(box) box.classList.add('show');
  e.target.reset();
  return false;
}

function showError(boxId, message) {
  const errorBox = document.getElementById(boxId);
  if(errorBox) {
    errorBox.innerHTML = message;
    errorBox.classList.add('show');
  }
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path></svg>`;
    btn.title = "Hide password";
  } else {
    input.type = 'password';
    btn.innerHTML = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>`;
    btn.title = "Show password";
  }
}

function handleLogin(e){
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value.trim();
  const roleSel = document.getElementById('login-role');
  const errorBox = document.getElementById('login-error');
  
  if(!roleSel || !roleSel.value){
    showError('login-error', 'Please select an account role.');
    return false;
  }

  if(!email || !password){
    showError('login-error', 'Please enter your email and password.');
    return false;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)){
    showError('login-error', 'Please enter a valid email address.');
    return false;
  }
  
  if(errorBox) errorBox.classList.remove('show');

  // Save the entered email so the dashboard can show it
  sessionStorage.setItem('logged_in_email', email);


  const rParam = (roleSel && roleSel.value) ? '?role=' + roleSel.value : '';
  window.location.href = 'dashboard.html' + rParam;
  return false;
}

function handleSignup(e){
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const phone = document.getElementById('signup-phone').value.trim();
  const password = document.getElementById('signup-password').value.trim();
  const confirm = document.getElementById('signup-confirm').value.trim();
  const errorBox = document.getElementById('signup-error');

  if(!name){
    showError('signup-error', 'Please enter your name.');
    return false;
  }
  
  const nameRegex = /^[A-Za-z\s]+$/;
  if(!nameRegex.test(name)){
    showError('signup-error', 'Name should only contain alphabetic characters.');
    return false;
  }
  
  if(!email){
    showError('signup-error', 'Please enter your email.');
    return false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)){
    showError('signup-error', 'Please enter a valid email address.');
    return false;
  }

  if(!phone){
    showError('signup-error', 'Please enter your phone number.');
    return false;
  }
  const phoneRegex = /^\d{1,10}$/;
  if(!phoneRegex.test(phone)){
    showError('signup-error', 'Phone number must be numeric and up to 10 digits.');
    return false;
  }

  if(!password){
    showError('signup-error', 'Please enter a password.');
    return false;
  }
  
  const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if(!passRegex.test(password)){
    showError('signup-error', 'Password must be at least 8 chars, with 1 uppercase, 1 lowercase, 1 number, and 1 special char.');
    return false;
  }
  
  if(password !== confirm){
    showError('signup-error', 'Passwords do not match.');
    return false;
  }

  if(errorBox) errorBox.classList.remove('show');
  const roleSel = document.getElementById('login-role');
    const rParam = (roleSel && roleSel.value) ? '?role=' + roleSel.value : '';
    window.location.href = 'dashboard.html' + rParam;
  return false;
}

function handleLogout(){
  window.location.href = 'login.html';
}

// Animation Observer
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.01
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

function initAnimations() {
  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// Initialize animations safely
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnimations);
} else {
  initAnimations();
}

// ---------- Advanced Functionality ----------

// Toast Notification
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  const icon = type === 'success' ? '✓' : '!';
  
  toast.innerHTML = '<div class="toast-icon">' + icon + '</div><div class="toast-message">' + message + '</div>';
  container.appendChild(toast);
  
  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => { toast.remove(); }, 400);
  }, 3000);
}

// Override newsletter to use toast
window.handleNewsletter = function(e) {
  e.preventDefault();
  e.target.reset();
  showToast('Successfully subscribed to our newsletter!', 'success');
  return false;
};

// Override contact form (if exists)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.onsubmit = function(e) {
    e.preventDefault();
    contactForm.reset();
    showToast('Message sent! We will get back to you shortly.', 'success');
    return false;
  };
}

// Interactive Booking Modal
window.openModal = function(time, btn) {
  if (btn.classList.contains('full')) return;
  const modal = document.getElementById('booking-modal');
  if (!modal) return;
  document.getElementById('modal-time-display').textContent = time;
  modal.classList.add('active');
};
window.closeModal = function() {
  const modal = document.getElementById('booking-modal');
  if (modal) modal.classList.remove('active');
};
window.confirmBooking = function() {
  closeModal();
  showToast('Booking request sent successfully!', 'success');
}

// Scroll effects (Header & Progress)
window.addEventListener('scroll', () => {
  const topbar = document.querySelector('.topbar');
  if (topbar) {
    if (window.scrollY > 50) topbar.classList.add('scrolled');
    else topbar.classList.remove('scrolled');
  }
  
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  }
});

// 3D Tilt Effect on hover cards
document.querySelectorAll('.card-hover-fx').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5; // max 5 deg
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale3d(1.02, 1.02, 1.02)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  });
});

// Smooth Page Transitions
document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const urlRole = urlParams.get('role');
  if(urlRole && typeof changeRole === 'function') {
    const rs = document.getElementById('role-select');
    if(rs) rs.value = urlRole;
    changeRole(urlRole);
  }
  document.body.classList.remove('fade-out');
  
  document.querySelectorAll('a').forEach(link => {
    if (link.hostname === window.location.hostname && !link.hash && link.target !== '_blank') {
      link.addEventListener('click', e => {
        e.preventDefault();
        document.body.classList.add('fade-out');
        setTimeout(() => {
          window.location = link.href;
        }, 300);
      });
    }
  });
});

// ---------- Homepage Testimonials Carousel ----------
let currentSlide = 0;
let carouselTimer = null;

function initCarousel() {
  const track = document.getElementById('carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const dotsContainer = document.getElementById('carousel-dots');
  
  if (!track || slides.length === 0) return;
  
  // Create dots
  dotsContainer.innerHTML = '';
  const totalSlides = Math.ceil(slides.length / (window.innerWidth > 880 ? 3 : 1));
  
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
  
  // Auto-play
  startCarouselTimer();
}

function startCarouselTimer() {
  stopCarouselTimer();
  carouselTimer = setInterval(() => {
    const slides = document.querySelectorAll('.carousel-slide');
    const itemsPerScreen = window.innerWidth > 880 ? 3 : 1;
    const totalSlides = Math.ceil(slides.length / itemsPerScreen);
    goToSlide((currentSlide + 1) % totalSlides);
  }, 5000);
}

function stopCarouselTimer() {
  if (carouselTimer) clearInterval(carouselTimer);
}

function goToSlide(slideIndex) {
  const track = document.getElementById('carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  if (!track || slides.length === 0) return;
  
  const itemsPerScreen = window.innerWidth > 880 ? 3 : 1;
  const totalSlides = Math.ceil(slides.length / itemsPerScreen);
  
  if (slideIndex < 0) slideIndex = totalSlides - 1;
  if (slideIndex >= totalSlides) slideIndex = 0;
  
  currentSlide = slideIndex;
  
  // Calculate exact offset to slide by screens
  const viewportWidth = track.parentElement.getBoundingClientRect().width;
  const gap = 20;
  const offset = currentSlide * (viewportWidth + gap);
  
  track.style.transform = `translateX(-${offset}px)`;
  
  // Update dots
  const dots = document.querySelectorAll('.carousel-dot');
  dots.forEach((dot, idx) => {
    if (idx === currentSlide) dot.classList.add('active');
    else dot.classList.remove('active');
  });
}

function moveSlide(direction) {
  startCarouselTimer(); // Reset timer
  goToSlide(currentSlide + direction);
}

window.moveSlide = moveSlide;

// ---------- Homepage Cost Calculator ----------
const treatmentPrices = {
  scaling: { base: 1499, text: "Scaling & Polish" },
  filling: { base: 1800, text: "Composite Filling" },
  rct: { base: 4500, text: "Root Canal (RCT)" },
  crown: { base: 9500, text: "Zirconia Crown" },
  implant: { base: 35000, text: "Titanium Implant" },
  whitening: { base: 8500, text: "Teeth Whitening" }
};

let selectedTreatment = 'scaling';

function selectCalcTreatment(treatment, btn) {
  selectedTreatment = treatment;
  document.querySelectorAll('.calc-treatment-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  
  // Adjust limits depending on treatment
  const qtySlider = document.getElementById('calc-qty');
  const qtyLabel = document.getElementById('calc-qty-label');
  if (!qtySlider) return;
  
  if (treatment === 'rct' || treatment === 'crown' || treatment === 'implant' || treatment === 'filling') {
    qtySlider.max = 8;
    qtyLabel.firstChild.textContent = "Number of teeth";
  } else {
    qtySlider.max = 1;
    qtySlider.value = 1;
    qtyLabel.firstChild.textContent = "Sessions / Visits";
  }
  document.getElementById('calc-qty-val').textContent = qtySlider.value;
  
  calculateCost();
}

function handleCalcSlider(val) {
  document.getElementById('calc-qty-val').textContent = val;
  calculateCost();
}

function calculateCost() {
  const qtySlider = document.getElementById('calc-qty');
  if (!qtySlider) return;
  
  const qty = parseInt(qtySlider.value) || 1;
  const hasInsurance = document.getElementById('calc-ins').checked;
  
  const treatment = treatmentPrices[selectedTreatment];
  const rawSubtotal = treatment.base * qty;
  
  // Insurance covers 80% for preventive, 50% for complex, 0% for cosmetic
  let insurancePercentage = 0;
  if (hasInsurance) {
    if (selectedTreatment === 'scaling' || selectedTreatment === 'filling') insurancePercentage = 0.8;
    else if (selectedTreatment === 'rct' || selectedTreatment === 'crown' || selectedTreatment === 'implant') insurancePercentage = 0.5;
  }
  
  const insCovered = Math.round(rawSubtotal * insurancePercentage);
  const finalTotal = rawSubtotal - insCovered;
  
  // Set breakdown display
  document.getElementById('calc-breakdown-sub').textContent = '₹' + rawSubtotal.toLocaleString('en-IN');
  document.getElementById('calc-breakdown-ins').textContent = '- ₹' + insCovered.toLocaleString('en-IN');
  
  // Animate the final price roll up
  animatePriceValue(finalTotal);
}

function animatePriceValue(targetVal) {
  const priceDisplay = document.getElementById('calc-price-display');
  if (!priceDisplay) return;
  
  const currentVal = parseInt(priceDisplay.textContent.replace(/[^0-9]/g, '')) || 0;
  const duration = 400; // ms
  const startTime = performance.now();
  
  function updatePrice(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out quad
    const easeProgress = progress * (2 - progress);
    const val = Math.round(currentVal + (targetVal - currentVal) * easeProgress);
    
    priceDisplay.textContent = '₹' + val.toLocaleString('en-IN');
    
    if (progress < 1) {
      requestAnimationFrame(updatePrice);
    } else {
      priceDisplay.textContent = '₹' + targetVal.toLocaleString('en-IN');
    }
  }
  
  requestAnimationFrame(updatePrice);
}

window.selectCalcTreatment = selectCalcTreatment;
window.handleCalcSlider = handleCalcSlider;
window.calculateCost = calculateCost;

// ---------- Homepage Slot Pre-Booking ----------
function bookSlotHome(time) {
  sessionStorage.setItem('prebooked_slot', time);
  // Auto-fill tomorrow's date for ease of scheduling
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  sessionStorage.setItem('prebooked_date', tomorrow.toISOString().split('T')[0]);
  showToast(`Time slot ${time} selected! Redirecting to create account...`, 'success');
  setTimeout(() => {
    window.location.href = 'signup.html';
  }, 1000);
}

window.bookSlotHome = bookSlotHome;

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const urlRole = urlParams.get('role');
  if(urlRole && typeof changeRole === 'function') {
    const rs = document.getElementById('role-select');
    if(rs) rs.value = urlRole;
    changeRole(urlRole);
  }
  initCarousel();
  
  const calcQtySlider = document.getElementById('calc-qty');
  if (calcQtySlider) {
    calculateCost();
  }
  
  // Dashboard Pre-booked Slot Check
  const apptList = document.getElementById('appt-list');
  if (apptList) {
    const prebookedTime = sessionStorage.getItem('prebooked_slot');
    const prebookedDate = sessionStorage.getItem('prebooked_date');
    if (prebookedTime && prebookedDate) {
      const bookDateInput = document.getElementById('book-date');
      if (bookDateInput) {
        bookDateInput.value = prebookedDate;
        
        // Find and select the slot button
        const slotButtons = document.querySelectorAll('#slot-picker .slot-pick-btn');
        slotButtons.forEach(btn => {
          if (btn.textContent.trim() === prebookedTime) {
            btn.classList.add('selected');
            btn.disabled = false;
          } else {
            btn.classList.remove('selected');
          }
        });
        
        // Open the appointments tab
        const apptNavBtn = document.querySelector('[data-target=appointments]');
        if (apptNavBtn) {
          showDashView('appointments', apptNavBtn);
        }
        
        // Show success alert
        setTimeout(() => {
          showToast(`Prefilled your pre-selected slot for ${prebookedTime}!`, 'success');
        }, 300);
        
        // Clear session storage so it doesn't trigger again
        sessionStorage.removeItem('prebooked_slot');
        sessionStorage.removeItem('prebooked_date');
      }
    }
  }
  
  // Handle transitions on resize
  window.addEventListener('resize', () => {
    initCarousel();
    goToSlide(0);
  });
});




// ---------- Dashboard Premium Functionality ----------

// Registry to track active chart instances
window.dashCharts = window.dashCharts || {};

function destroyChart(canvasId) {
  if (window.dashCharts[canvasId]) {
    window.dashCharts[canvasId].destroy();
    delete window.dashCharts[canvasId];
  }
}

// Draw Patient Biometrics polar area chart
function initPatientChart() {
  const canvas = document.getElementById('patientRadarChart');
  if (!canvas) return;
  destroyChart('patientRadarChart');

  const isDark = document.body.classList.contains('dark-theme') || document.querySelector('.dash-premium') !== null;
  const textColor = isDark ? '#94A3B8' : '#475569';
  const gridColor = isDark ? '#334155' : '#E2E8F0';

  const ctx = canvas.getContext('2d');
  window.dashCharts['patientRadarChart'] = new Chart(ctx, {
    type: 'polarArea',
    data: {
      labels: ['Plaque Index', 'Gum Health', 'Floss rate', 'Cavity control', 'Enamel strength'],
      datasets: [{
        label: 'Oral Scores',
        data: [85, 92, 70, 95, 88],
        backgroundColor: [
          'rgba(20, 184, 166, 0.25)', // Teal
          'rgba(14, 118, 110, 0.25)', // Sea Deep
          'rgba(217, 119, 6, 0.25)',  // Coral
          'rgba(34, 197, 94, 0.25)',  // Green
          'rgba(59, 130, 246, 0.25)'  // Blue
        ],
        borderColor: isDark ? '#334155' : '#E2E8F0',
        borderWidth: 1.5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          grid: { color: gridColor },
          angleLines: { color: gridColor },
          pointLabels: {
            color: textColor,
            font: { family: 'Manrope', size: 10, weight: '600' }
          },
          ticks: {
            backdropColor: 'transparent',
            color: textColor,
            font: { size: 9 }
          }
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}

// Draw Dentist treatments bar chart
function initDentistChart() {
  const canvas = document.getElementById('dentistTreatmentsChart');
  if (!canvas) return;
  destroyChart('dentistTreatmentsChart');

  const isDark = document.body.classList.contains('dark-theme') || document.querySelector('.dash-premium') !== null;
  const textColor = isDark ? '#94A3B8' : '#475569';
  const gridColor = isDark ? '#334155' : '#E2E8F0';

  const ctx = canvas.getContext('2d');
  window.dashCharts['dentistTreatmentsChart'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['RCT', 'Fillings', 'Cleanings', 'Whitening', 'Scans'],
      datasets: [{
        label: 'Completed Treatments',
        data: [14, 28, 45, 18, 35],
        backgroundColor: 'rgba(217, 119, 6, 0.75)', // Coral
        hoverBackgroundColor: 'rgba(180, 83, 9, 0.9)',
        borderRadius: 8,
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: textColor, font: { family: 'Manrope', weight: '600' } }
        },
        y: {
          grid: { color: gridColor },
          ticks: { color: textColor }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// Draw Practice Financial revenue growth chart
function initAdminChart() {
  const canvas = document.getElementById('adminFinancialChart');
  if (!canvas) return;
  destroyChart('adminFinancialChart');

  const isDark = document.body.classList.contains('dark-theme') || document.querySelector('.dash-premium') !== null;
  const textColor = isDark ? '#94A3B8' : '#475569';
  const gridColor = isDark ? '#334155' : '#E2E8F0';

  const ctx = canvas.getContext('2d');
  window.dashCharts['adminFinancialChart'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Monthly Revenue (₹)',
        data: [180000, 220000, 205000, 270000, 310000, 324500],
        borderColor: 'rgba(14, 118, 110, 1)', // Sea deep
        backgroundColor: 'rgba(14, 118, 110, 0.05)',
        tension: 0.35,
        fill: true,
        borderWidth: 3,
        pointBackgroundColor: 'rgba(14, 118, 110, 1)'
      }, {
        label: 'Patient Enrollments',
        data: [42, 58, 49, 71, 79, 84],
        borderColor: 'rgba(217, 119, 6, 1)', // Coral
        backgroundColor: 'transparent',
        tension: 0.35,
        borderWidth: 2,
        pointBackgroundColor: 'rgba(217, 119, 6, 1)',
        yAxisID: 'y1'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: textColor, font: { family: 'Manrope', weight: '600' } }
        },
        y: {
          grid: { color: gridColor },
          ticks: { color: textColor }
        },
        y1: {
          position: 'right',
          grid: { display: false },
          ticks: { color: textColor }
        }
      },
      plugins: {
        legend: {
          labels: { color: textColor, font: { family: 'Manrope', size: 11 } }
        }
      }
    }
  });
}

// Master initializer for charts
function initDashboardCharts(role) {
  setTimeout(() => {
    if (role === 'patient') {
      initPatientChart();
    } else if (role === 'dentist') {
      initDentistChart();
    } else if (role === 'admin') {
      initAdminChart();
    }
  }, 100);
}

// ---------- Dark Theme Manager ----------
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  const icon = document.getElementById('theme-btn-icon');
  
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    if (icon) {
      // Switch icon to sun
      icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z"></path>';
    }
  } else {
    document.body.classList.remove('dark-theme');
    if (icon) {
      // Switch icon to moon
      icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
    }
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-theme');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  initTheme();
  
  // Re-draw active charts with updated theme colors
  const activeRole = sessionStorage.getItem('logged_in_role') || 'patient';
  initDashboardCharts(activeRole);
  
  showToast(isDark ? 'Dark Theme activated.' : 'Light Theme activated.', 'success');
}

// Run theme check immediately
initTheme();

// ---------- Live Notifications System ----------
let mockNotifications = [
  { id: 1, type: 'billing', title: 'Outstanding Balance', desc: 'Invoice #INV-8420 is outstanding (₹1,200.00)', time: '2 hours ago', urgent: true },
  { id: 2, type: 'calendar', title: 'Upcoming Cleaning Visit', desc: 'Next scheduled checkup with Dr. Chen on Oct 14 at 10:00 AM', time: '1 day ago', urgent: false },
  { id: 3, type: 'scan', title: 'Medical Scans Uploaded', desc: 'Panoramic X-Ray files processed by Dr. M. Smith', time: '2 days ago', urgent: false }
];

function toggleNotificationDropdown() {
  const dropdown = document.getElementById('noti-dropdown');
  if (dropdown) {
    dropdown.classList.toggle('active');
  }
}

function renderNotifications() {
  const container = document.getElementById('noti-list-container');
  const badge = document.getElementById('noti-badge');
  if (!container) return;

  if (mockNotifications.length === 0) {
    container.innerHTML = '<div style="padding:20px; text-align:center; color:var(--ink-soft); font-size:0.85rem;">All caught up! No notifications.</div>';
    if (badge) badge.style.display = 'none';
    return;
  }

  if (badge) badge.style.display = 'block';
  
  container.innerHTML = mockNotifications.map(noti => {
    let iconClass = noti.urgent ? 'noti-item urgent' : 'noti-item';
    let iconSvg = '';
    
    if (noti.type === 'billing') {
      iconSvg = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width:16px; height:16px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
    } else if (noti.type === 'calendar') {
      iconSvg = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width:16px; height:16px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>';
    } else {
      iconSvg = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width:16px; height:16px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>';
    }

    return `
      <div class="${iconClass}" onclick="handleNotiClick(${noti.id})">
        <div class="noti-icon">${iconSvg}</div>
        <div class="noti-text">
          <span class="noti-title">${noti.title}</span>
          <span class="noti-desc">${noti.desc}</span>
          <span class="noti-time">${noti.time}</span>
        </div>
      </div>
    `;
  }).join('');
}

function handleNotiClick(id) {
  toggleNotificationDropdown();
  const noti = mockNotifications.find(n => n.id === id);
  if (!noti) return;

  if (noti.type === 'billing') {
    openModal('pay-bills');
  } else if (noti.type === 'calendar') {
    switchTab('dv-appointments', document.querySelectorAll('#nav-patient .dash-nav-item')[1]);
  } else if (noti.type === 'scan') {
    openModal('view-xray');
  }
}

function clearAllNotifications() {
  mockNotifications = [];
  renderNotifications();
  showToast('All notifications cleared.', 'success');
}

// Close notifications dropdown when clicking outside
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('noti-dropdown');
  const trigger = dropdown ? dropdown.parentElement : null;
  if (dropdown && dropdown.classList.contains('active') && trigger && !trigger.contains(e.target)) {
    dropdown.classList.remove('active');
  }
});

// ---------- Live Patient Directory Search ----------
function handlePatientSearch(query) {
  const trs = document.querySelectorAll('#directory-table tbody tr');
  const lowerQuery = query.toLowerCase().trim();
  
  trs.forEach(row => {
    const text = row.textContent.toLowerCase();
    if (text.includes(lowerQuery)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

// ---------- Global Search Filter ----------
function handleGlobalSearch(query) {
  const activeRole = sessionStorage.getItem('logged_in_role') || 'patient';
  const lowerQuery = query.toLowerCase().trim();
  
  if (activeRole === 'dentist') {
    // If dentist is active, global search filters patient lists
    const patientSearch = document.getElementById('patient-dir-search');
    if (patientSearch) {
      patientSearch.value = query;
      handlePatientSearch(query);
    }
  } else if (activeRole === 'patient') {
    // Patient views search filters appointment lists
    const apptRows = document.querySelectorAll('#appt-list tr');
    apptRows.forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(lowerQuery) ? '' : 'none';
    });
  } else {
    // Admin searches billing transaction ledger
    const transRows = document.querySelectorAll('#dv-ad-analytics table tr');
    transRows.forEach((row, idx) => {
      if (idx === 0) return; // skip header
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(lowerQuery) ? '' : 'none';
    });
  }
}

// ---------- Modals Handler ----------
window.openModal = function(modalId) {
  document.querySelectorAll('.custom-modal-backdrop').forEach(modal => {
    modal.classList.remove('active');
  });

  const modal = document.getElementById('modal-' + modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
};

window.closeCustomModal = function() {
  document.querySelectorAll('.custom-modal-backdrop').forEach(modal => {
    modal.classList.remove('active');
  });
  document.body.style.overflow = '';
};

// Close modal when clicking backdrop
document.querySelectorAll('.custom-modal-backdrop').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeCustomModal();
    }
  });
});

// ESC key to close modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCustomModal();
  }
});

// Dynamic Invoice details popup
window.openInvoiceModal = function(invNum, price, status, date) {
  document.getElementById('inv-modal-title').textContent = 'Invoice ' + invNum;
  document.getElementById('inv-modal-date').textContent = 'Issued: ' + date;
  document.getElementById('inv-modal-price').textContent = price;
  
  const statusBadge = document.getElementById('inv-modal-status');
  if (statusBadge) {
    statusBadge.textContent = status;
    statusBadge.className = 'badge ' + (status === 'Paid' ? 'paid' : 'due');
  }
  
  openModal('invoice-details');
};

// Dentist dynamic consultation session popup
window.openClinicSessionModal = function(name, procedure, notes) {
  document.getElementById('session-patient-name').textContent = name;
  document.getElementById('session-procedure').textContent = procedure;
  document.getElementById('session-alert').textContent = notes;
  document.getElementById('session-clinical-notes').value = '';
  
  openModal('dentist-session');
};

// ---------- Business Action Simulations ----------

// Simulate Patient Invoice Payment
window.processInvoicePayment = function() {
  showToast('Contacting payment gateway. Please authorize...', 'success');
  closeCustomModal();
  
  setTimeout(() => {
    // Clear balance due indicators
    const balanceText = document.getElementById('patient-balance-text');
    if (balanceText) {
      balanceText.textContent = '₹0.00';
    }
    
    // Clear outstanding billing statement table badge
    const outstandingBadge = document.getElementById('table-due-badge');
    if (outstandingBadge) {
      outstandingBadge.textContent = 'Paid';
      outstandingBadge.className = 'badge paid';
    }
    
    // Remove billing alert from notifications
    mockNotifications = mockNotifications.filter(n => n.type !== 'billing');
    renderNotifications();
    
    showToast('Payment settled successfully! Transaction ID: TXN-84911', 'success');
  }, 1500);
};

// Message Chat box appending
window.sendMessageToChat = function(e) {
  e.preventDefault();
  const input = document.getElementById('chat-input-text');
  const chatBox = document.getElementById('clinic-chat-box');
  if (!input || !chatBox) return false;
  
  const val = input.value.trim();
  if (!val) return false;
  
  // User bubble
  const userBubble = document.createElement('div');
  userBubble.style.cssText = 'align-self: flex-end; background: var(--sea); color: #fff; padding: 8px 12px; border-radius: 12px; max-width: 80%; font-size: 0.85rem;';
  userBubble.textContent = val;
  chatBox.appendChild(userBubble);
  
  input.value = '';
  chatBox.scrollTop = chatBox.scrollHeight;
  
  // Auto Reply after 1 second
  setTimeout(() => {
    const replyBubble = document.createElement('div');
    replyBubble.style.cssText = 'align-self: flex-start; background: var(--surface); border: 1px solid var(--line); padding: 8px 12px; border-radius: 12px; max-width: 80%; font-size: 0.85rem;';
    replyBubble.innerHTML = '<span style="font-weight:700; color:var(--sea); display:block; margin-bottom:2px; font-size:0.75rem;">Clinic Frontdesk</span>Received your query. Receptionist Vinita will review this and reply back shortly!';
    chatBox.appendChild(replyBubble);
    chatBox.scrollTop = chatBox.scrollHeight;
    
    // Notify sound-like toast
    showToast('New message received from clinical frontdesk.', 'success');
  }, 1000);
  
  return false;
};

// Medical history details save
window.handleMedicalSave = function(e) {
  e.preventDefault();
  closeCustomModal();
  showToast('Intake medical history questionnaire updated.', 'success');
  return false;
};

// Dentist Clinical session finalization
window.saveClinicSession = function() {
  const notesVal = document.getElementById('session-clinical-notes').value.trim();
  const pName = document.getElementById('session-patient-name').textContent;
  
  closeCustomModal();
  showToast('Finalized dental session for ' + pName + '. Billing code generated.', 'success');
};

// Dentist Patient enrollment
window.handleEnrollPatient = function(e) {
  e.preventDefault();
  const name = document.getElementById('enroll-name').value.trim();
  const procedure = document.getElementById('enroll-procedure').value;
  if (!name) return false;
  
  const tbody = document.getElementById('directory-tbody');
  if (tbody) {
    const newId = '#PT-' + Math.floor(Math.random() * 100 + 200);
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    const row = document.createElement('tr');
    
    row.innerHTML = `
      <td>${newId}</td>
      <td><strong>${name}</strong></td>
      <td>${date}</td>
      <td>1 Treatment Completed</td>
      <td>
        <button class="btn btn-ghost btn-sm" onclick="showToast('Loading details for ${name}...', 'success')">Patient Ledger</button>
        <button class="btn btn-ghost btn-sm" onclick="showToast('Secure medication module opening...', 'success')">E-Prescribe</button>
      </td>
    `;
    tbody.prepend(row);
  }
  
  closeCustomModal();
  e.target.reset();
  showToast('Successfully enrolled ' + name + ' into clinical records.', 'success');
  return false;
};

// ---------- Dashboard Multi-Role Switcher ----------
function changeRole(role) {
  if (role === 'doctor') role = 'dentist';

  // Hide all navigation elements
  const navPatient = document.getElementById('nav-patient');
  const navDentist = document.getElementById('nav-dentist');
  const navAdmin = document.getElementById('nav-admin');
  
  if (navPatient) navPatient.style.display = 'none';
  if (navDentist) navDentist.style.display = 'none';
  if (navAdmin) navAdmin.style.display = 'none';
  
  // Show active role navigation
  const activeNav = document.getElementById('nav-' + role);
  if (activeNav) activeNav.style.display = 'flex';
  
  // Update state variable
  sessionStorage.setItem('logged_in_role', role);
  
  // Cache selector value
  const roleSelect = document.getElementById('role-select');
  if (roleSelect) {
    roleSelect.value = role;
  }

  // Update Sidebar identity details
  const avatar = document.getElementById('sidebar-avatar');
  const nameEl = document.getElementById('sidebar-name');
  const roleLabel = document.getElementById('sidebar-role-label');
  const emailEl = document.getElementById('sidebar-email');

  // Use the actual email typed at login, fallback to role defaults
  const storedEmail = sessionStorage.getItem('logged_in_email');

  const defaultPatientEmail = 'priya.sharma@email.com';
  const defaultDentistEmail = 'dr.vinay@stackly.in';
  const defaultAdminEmail = 'admin@stackly.in';

  const mailIcon = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width:12px;height:12px;flex-shrink:0;stroke-width:2;"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>`;

  let displayName = "";
  let displayEmail = "";

  if (role === 'patient') {
    displayEmail = storedEmail || defaultPatientEmail;
    displayName = (displayEmail === defaultPatientEmail) ? 'Priya Sharma' : formatNameFromEmail(displayEmail);
    if (avatar) avatar.textContent = displayName.charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = displayName;
    if (roleLabel) roleLabel.textContent = 'Patient';
    if (emailEl) emailEl.innerHTML = mailIcon + ' ' + displayEmail;

    switchTab('dv-overview', document.querySelector('#nav-patient .dash-nav-item'));
  } else if (role === 'dentist' || role === 'doctor') {
    displayEmail = storedEmail || defaultDentistEmail;
    displayName = (displayEmail === defaultDentistEmail) ? 'Dr. Vinay Verma' : 'Dr. ' + formatNameFromEmail(displayEmail);
    if (avatar) avatar.textContent = displayName.replace('Dr. ', '').charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = displayName;
    if (roleLabel) roleLabel.textContent = 'Dentist';
    if (emailEl) emailEl.innerHTML = mailIcon + ' ' + displayEmail;

    switchTab('dv-dr-schedule', document.querySelector('#nav-dentist .dash-nav-item'));
  } else if (role === 'admin') {
    displayEmail = storedEmail || defaultAdminEmail;
    displayName = (displayEmail === defaultAdminEmail) ? 'Clinic Admin' : formatNameFromEmail(displayEmail) + ' (Admin)';
    if (avatar) avatar.textContent = displayName.charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = displayName;
    if (roleLabel) roleLabel.textContent = 'Administrator';
    if (emailEl) emailEl.innerHTML = mailIcon + ' ' + displayEmail;

    switchTab('dv-ad-analytics', document.querySelector('#nav-admin .dash-nav-item'));
  }
}

function formatNameFromEmail(email) {
  const namePart = email.split('@')[0];
  return namePart.split(/[._-]/).map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
}

function switchTab(viewId, navItem) {
  // Hide all view panels
  document.querySelectorAll('.dash-view').forEach(view => {
    view.classList.remove('active');
  });
  
  // Reset all active nav item states
  document.querySelectorAll('.dash-nav-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Activate selected panel
  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.classList.add('active');
  }
  
  // Highlight selected navigation option
  if (navItem) {
    navItem.classList.add('active');
  }

  // Close mobile sidebar if it's open
  const dashSidebar = document.querySelector('.dash-sidebar');
  if (dashSidebar && dashSidebar.classList.contains('mobile-active')) {
    dashSidebar.classList.remove('mobile-active');
  }
  
  // Scroll containers to top
  const mainEl = document.querySelector('.dash-main');
  if (mainEl) mainEl.scrollTop = 0;
  window.scrollTop = 0;

  // Initialize charts dynamically for the view
  const activeRole = sessionStorage.getItem('logged_in_role') || 'patient';
  initDashboardCharts(activeRole);
}

// ---------- Sidebar Dental Tips Rotation ----------
const dentalTips = [
  "Brush gently for 2 minutes twice a day to protect your tooth enamel.",
  "Flossing daily removes plaque and food from areas brushes can't reach.",
  "Replace your toothbrush every 3-4 months, or sooner if bristles are frayed.",
  "Drink clean water after meals to rinse away food acids and sugars.",
  "Limit sweet snacks and sodas to prevent cavity-causing acid buildup.",
  "Schedule clinic cleanings every 6 months to prevent calculus buildup."
];

let currentTipIdx = 0;
function rotateTip() {
  const tipEl = document.getElementById('sidebar-tip-text');
  if (tipEl) {
    tipEl.style.transition = 'opacity 0.15s ease';
    tipEl.style.opacity = 0;
    setTimeout(() => {
      currentTipIdx = (currentTipIdx + 1) % dentalTips.length;
      tipEl.textContent = dentalTips[currentTipIdx];
      tipEl.style.opacity = 1;
    }, 150);
  }
}

// Dynamic elements check on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Check and update notifications
  renderNotifications();
  
  // Pick an initial tip randomly
  const tipEl = document.getElementById('sidebar-tip-text');
  if (tipEl) {
    currentTipIdx = Math.floor(Math.random() * dentalTips.length);
    tipEl.textContent = dentalTips[currentTipIdx];
  }

  const urlParams = new URLSearchParams(window.location.search);
  const urlRole = urlParams.get('role');
  const sessionRole = sessionStorage.getItem('logged_in_role') || 'patient';
  const finalRole = urlRole || sessionRole;
  
  changeRole(finalRole);
});

window.changeRole = changeRole;
window.switchTab = switchTab;
window.closeCustomModal = closeCustomModal;
window.rotateTip = rotateTip;

// ---------- Roster Shift Scheduler ----------
function addRosterEntry() {
  const nameInput = document.getElementById('roster-new-staff');
  const daySelect = document.getElementById('roster-new-day');
  if (!nameInput || !nameInput.value.trim()) {
    showToast('Please enter a staff name to add.', 'error');
    return;
  }
  const name = nameInput.value.trim();
  const day = daySelect ? daySelect.value : 'Monday';
  const tbody = document.querySelector('#roster-table tbody');
  if (!tbody) return;

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const selectHtml = days.map(d => {
    const slots = ['Morning', 'Afternoon', 'Full Day', 'Off'];
    const options = slots.map(s => `<option${s === (d === day ? 'Full Day' : 'Off') ? ' selected' : ''}>${s}</option>`).join('');
    return `<td><select class="roster-slot" style="border:1px solid var(--line); border-radius:6px; padding:4px 8px; background:var(--surface); color:var(--ink); font-size:0.82rem;">${options}</select></td>`;
  }).join('');

  const initial = name.trim().charAt(0).toUpperCase();
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><strong>${name}</strong></td>${selectHtml}<td><span class="badge due" style="font-size:0.72rem;">ON-CALL</span></td>`;
  tbody.appendChild(tr);
  nameInput.value = '';
  showToast(`${name} added to on-call roster.`, 'success');
}

function saveRosterSchedule() {
  closeCustomModal();
  showToast('✅ Weekly roster published successfully! Staff notifications sent.', 'success');
}

// ---------- Configure Fee Schedule ----------
function addFeeRow() {
  const service = document.getElementById('fee-new-service');
  const code = document.getElementById('fee-new-code');
  const std = document.getElementById('fee-new-std');
  if (!service || !service.value.trim()) {
    showToast('Please enter a service name to add.', 'error');
    return;
  }
  const tbody = document.getElementById('fee-table-body');
  if (!tbody) return;

  const tr = document.createElement('tr');
  const inputStyle = 'width:80px; padding:4px 8px; border:1px solid var(--line); border-radius:6px; background:var(--surface); color:var(--ink); font-size:0.82rem;';
  tr.innerHTML = `
    <td>${service.value.trim()}</td>
    <td><input type="text" value="${code ? code.value.trim() : ''}" class="fee-code-input" style="${inputStyle}"></td>
    <td><input type="number" value="${std ? std.value.trim() : '0'}" class="fee-std-input" style="${inputStyle}"></td>
    <td><input type="number" placeholder="—" class="fee-ins-input" style="${inputStyle}"></td>
  `;
  tbody.appendChild(tr);
  service.value = '';
  if (code) code.value = '';
  if (std) std.value = '';
  showToast(`Service "${tr.querySelector('td').textContent}" added to fee schedule.`, 'success');
}

function saveFeeSchedule() {
  const rows = document.querySelectorAll('#fee-table-body tr');
  let count = 0;
  rows.forEach(() => count++);
  closeCustomModal();
  showToast(`✅ Fee schedule saved! ${count} services updated and synced.`, 'success');
}

window.addRosterEntry = addRosterEntry;
window.saveRosterSchedule = saveRosterSchedule;
window.addFeeRow = addFeeRow;
window.saveFeeSchedule = saveFeeSchedule;

// ---------- Clinic Settings Save ----------
function saveClinicSettings() {
  showToast('✅ Clinic settings saved and updated successfully!', 'success');
}

// ---------- Generic Table Filter ----------
function filterTable(query, tableId) {
  const tbl = document.getElementById(tableId);
  if (!tbl) return;
  const rows = tbl.querySelectorAll('tbody tr');
  const q = query.toLowerCase().trim();
  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

window.saveClinicSettings = saveClinicSettings;
window.filterTable = filterTable;

// Mobile Menu Toggle


function closeMobileMenu() {
  document.querySelectorAll('.topbar.mobile-active').forEach(topbar => topbar.classList.remove('mobile-active'));
  document.querySelectorAll('.nav-links.mobile-active, .nav-links.open').forEach(nav => {
    nav.classList.remove('mobile-active');
    nav.classList.remove('open');
  });
  document.querySelectorAll('.auth-btns.mobile-active').forEach(auth => auth.classList.remove('mobile-active'));
  document.querySelectorAll('.dash-sidebar.mobile-active').forEach(sidebar => sidebar.classList.remove('mobile-active'));
  document.querySelectorAll('.mobile-overlay.show').forEach(overlay => overlay.classList.remove('show'));
  document.body.classList.remove('menu-open');
}

function toggleMenu(btn) {
  const topbar = btn.closest('.topbar');
  if (topbar) {
    const navLinks = topbar.querySelector('.nav-links');
    const authBtns = topbar.querySelector('.auth-btns');
    const overlay = document.querySelector('.mobile-overlay');
    const isOpen = navLinks && (navLinks.classList.contains('mobile-active') || navLinks.classList.contains('open'));

    topbar.classList.toggle('mobile-active', !isOpen);
    if (navLinks) {
      navLinks.classList.toggle('mobile-active', !isOpen);
      navLinks.classList.toggle('open', !isOpen);
    }
    if (authBtns) authBtns.classList.toggle('mobile-active', !isOpen);
    if (overlay) overlay.classList.toggle('show', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
    return;
  }

  const mobileTopbar = btn.closest('.mobile-dash-topbar');
  const dashSidebar = btn.closest('.dash-sidebar') || (mobileTopbar ? document.querySelector('.dash-sidebar') : null);
  if (dashSidebar) {
    const isOpen = dashSidebar.classList.contains('mobile-active');
    dashSidebar.classList.toggle('mobile-active', !isOpen);

    let overlay = document.querySelector('.mobile-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'mobile-overlay';
      overlay.onclick = closeMobileMenu;
      document.body.appendChild(overlay);
    }
    overlay.classList.toggle('show', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  }
}

function toggleMobileMenu() {
  const btn = document.querySelector('.topbar .mobile-menu-btn');
  if (btn) {
    toggleMenu(btn);
    return;
    }

    // Mobile Dashboard Sidebar Toggle
    const dashTopbar = btn.closest('.mobile-dash-topbar');
    if (dashTopbar) {
      const sidebar = document.querySelector('.dash-sidebar');
      if (sidebar) {
        const isOpen = sidebar.style.transform === 'translateX(0px)';
        sidebar.style.transform = isOpen ? 'translateX(-100%)' : 'translateX(0px)';
        sidebar.style.zIndex = '999';
      }
      return;
    }

    closeMobileMenu();
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 880) {
    closeMobileMenu();
  }
});

document.addEventListener('click', (event) => {
  // Close menu when clicking on navigation links
  if (event.target.closest('.nav-links a')) { setTimeout(() => closeMobileMenu(), 150); }
  
  // Close menu when clicking on the overlay
  const overlay = event.target.closest('.mobile-overlay.show');
  if (overlay) {
    closeMobileMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMobileMenu();
  }
});

window.toggleMenu = toggleMenu;
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;

document.addEventListener('DOMContentLoaded', () => {
  
});


/* ============================================================
   Hero Background Image Auto-Slideshow
   ============================================================ */
(function() {
  function initHeroSlider() {
    const slider = document.querySelector('.hero-bg-slider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.slide');
    if (slides.length < 2) return;

    let current = 0;

    // Add ken-burns CSS animation per slide
    const style = document.createElement('style');
    style.textContent = `
      .hero-bg-slider .slide {
        transform: scale(1.08);
        transition: opacity 1.4s ease-in-out, transform 8s ease-in-out;
      }
      .hero-bg-slider .slide.active {
        opacity: 1 !important;
        transform: scale(1) !important;
      }
    `;
    document.head.appendChild(style);

    // Mark first slide active
    slides[current].classList.add('active');

    function nextSlide() {
      const prev = current;
      current = (current + 1) % slides.length;

      slides[prev].classList.remove('active');
      slides[current].classList.add('active');
    }

    setInterval(nextSlide, 4500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroSlider);
  } else {
    initHeroSlider();
  }
})();

// Fix for Back/Forward Cache (bfcache) blank page issue
window.addEventListener('pageshow', function(event) {
  if (event.persisted || document.body.classList.contains('fade-out')) {
    document.body.classList.remove('fade-out');
  }
});
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.dash-main button').forEach(btn => {
    const oc = btn.getAttribute('onclick') || '';
    if (!oc.includes('switchTab') && !btn.classList.contains('tab-btn')) {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = '404.html';
      };
    }
  });
});



