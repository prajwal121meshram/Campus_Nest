/**
 * CampusNest - Main Client-Side JavaScript
 * Author: Google Antigravity Team
 * Description: Interactive logic for Search, Filtering, Wishlist, Authentication, Modals & Toast Notifications
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyNavbar();
  initMobileNav();
  initWishlist();
  initSearchAndFilter();
  initRoomModal();
  initAuthForms();
  initScrollAnimations();
});

/* =--------------------------------------------------------------------------
   1. STICKY NAVBAR
   -------------------------------------------------------------------------- */
function initStickyNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* =--------------------------------------------------------------------------
   2. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeBtn = document.querySelector('.mobile-nav-close');
  const overlay = document.querySelector('.nav-overlay');

  if (!hamburger || !mobileNav) return;

  function openDrawer() {
    mobileNav.classList.add('open');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileNav.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  hamburger.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);
}

/* =--------------------------------------------------------------------------
   3. WISHLIST MANAGEMENT (LOCAL STORAGE)
   -------------------------------------------------------------------------- */
function initWishlist() {
  const wishlistBtns = document.querySelectorAll('.wishlist-btn');
  let savedWishlist = JSON.parse(localStorage.getItem('campusnest_wishlist') || '[]');

  wishlistBtns.forEach(btn => {
    const roomId = btn.getAttribute('data-room-id');
    if (savedWishlist.includes(roomId)) {
      btn.classList.add('active');
      btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      savedWishlist = JSON.parse(localStorage.getItem('campusnest_wishlist') || '[]');
      
      if (savedWishlist.includes(roomId)) {
        savedWishlist = savedWishlist.filter(id => id !== roomId);
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
        showToast('Removed from Wishlist', 'info');
      } else {
        savedWishlist.push(roomId);
        btn.classList.add('active');
        btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
        showToast('Added to Wishlist!', 'success');
      }
      
      localStorage.setItem('campusnest_wishlist', JSON.stringify(savedWishlist));
    });
  });
}

/* =--------------------------------------------------------------------------
   4. SEARCH AND FILTER LOGIC
   -------------------------------------------------------------------------- */
const sampleRoomsData = [
  {
    id: 'room-1',
    title: 'ABC Student PG',
    price: 5000,
    location: 'Bajaj Nagar, Nagpur',
    college: 'VNIT Nagpur',
    distance: '0.5 km from VNIT',
    type: 'Single',
    gender: 'Boys',
    rating: 4.8,
    reviewsCount: 34,
    facilities: ['High-speed Wifi', 'Food Included', 'AC', 'Daily Housekeeping'],
    image: 'assets/images/room-1.jpg',
    owner: { name: 'Rajesh Sharma', phone: '+91 98765 43210', verified: true }
  },
  {
    id: 'room-2',
    title: 'Sai Residency & Hostel',
    price: 7000,
    location: 'Katol Road, Nagpur',
    college: 'RCOEM Nagpur',
    distance: '0.8 km from RCOEM',
    type: 'Double',
    gender: 'Girls',
    rating: 4.9,
    reviewsCount: 52,
    facilities: ['Attached Balcony', '24x7 Security', 'Study Desk', 'Power Backup'],
    image: 'assets/images/room-2.jpg',
    owner: { name: 'Sunita Patil', phone: '+91 98230 11223', verified: true }
  },
  {
    id: 'room-3',
    title: 'Shree Hostel & Stays',
    price: 3500,
    location: 'Wanadongri, Nagpur',
    college: 'YCCE Nagpur',
    distance: '1.2 km from YCCE',
    type: 'Triple',
    gender: 'Boys',
    rating: 4.6,
    reviewsCount: 28,
    facilities: ['Mess Facility', 'RO Water', 'CCTV', 'Washing Machine'],
    image: 'assets/images/room-3.jpg',
    owner: { name: 'Anil Deshmukh', phone: '+91 97654 88990', verified: true }
  },
  {
    id: 'room-4',
    title: 'Student Nest Accommodation',
    price: 1800,
    location: 'Khandala Road, Nagpur',
    college: 'JD College of Engineering',
    distance: '1.5 km from JD College',
    type: 'Double',
    gender: 'Boys',
    rating: 4.7,
    reviewsCount: 19,
    facilities: ['High-speed Wifi', 'Parking', 'Study Room', 'Hot Water'],
    image: 'assets/images/room-4.jpg',
    owner: { name: 'Vikas Kulkarni', phone: '+91 99887 66554', verified: true }
  }
];

function initSearchAndFilter() {
  const searchForm = document.querySelector('.search-form');
  if (!searchForm) return;

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const collegeSelect = document.getElementById('search-college')?.value || '';
    const budgetSelect = document.getElementById('search-budget')?.value || '';
    const typeSelect = document.getElementById('search-type')?.value || '';
    const genderSelect = document.getElementById('search-gender')?.value || '';

    filterAndDisplayRooms(collegeSelect, budgetSelect, typeSelect, genderSelect);
  });
}

function filterAndDisplayRooms(college, budget, type, gender) {
  const roomsContainer = document.querySelector('.rooms-grid');
  if (!roomsContainer) return;

  const filtered = sampleRoomsData.filter(room => {
    if (college && college !== 'all' && !room.college.toLowerCase().includes(college.toLowerCase())) return false;
    if (gender && gender !== 'all' && room.gender.toLowerCase() !== gender.toLowerCase()) return false;
    if (type && type !== 'all' && room.type.toLowerCase() !== type.toLowerCase()) return false;
    
    if (budget && budget !== 'all') {
      const maxPrice = parseInt(budget, 10);
      if (room.price > maxPrice) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    roomsContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem;">
        <i class="fa-solid fa-folder-open" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
        <h3 style="font-size: 1.25rem; color: var(--dark-navy);">No Matching Rooms Found</h3>
        <p style="color: var(--text-muted); font-size: 0.95rem;">Try adjusting your college or budget filters.</p>
      </div>
    `;
    return;
  }

  renderRoomCards(filtered, roomsContainer);
  showToast(`Found ${filtered.length} property match(es)`, 'success');
}

function renderRoomCards(rooms, container) {
  let savedWishlist = JSON.parse(localStorage.getItem('campusnest_wishlist') || '[]');
  
  container.innerHTML = rooms.map(room => `
    <div class="room-card" data-room-id="${room.id}">
      <div class="room-image-wrap">
        <img src="${room.image}" alt="${room.title}" loading="lazy">
        <button class="wishlist-btn ${savedWishlist.includes(room.id) ? 'active' : ''}" data-room-id="${room.id}" aria-label="Add to wishlist">
          <i class="${savedWishlist.includes(room.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>
        <div class="room-badges">
          <span class="badge badge-verified"><i class="fa-solid fa-circle-check"></i> Verified</span>
          <span class="badge badge-gender">${room.gender}</span>
        </div>
      </div>
      <div class="room-content">
        <div class="room-header">
          <h3 class="room-title">${room.title}</h3>
          <div class="room-rating">
            <i class="fa-solid fa-star"></i>
            <span>${room.rating}</span>
          </div>
        </div>
        <div class="room-location">
          <i class="fa-solid fa-location-dot"></i>
          <span>${room.location}</span>
        </div>
        <div class="room-distance">
          <i class="fa-solid fa-graduation-cap"></i>
          <span>${room.distance}</span>
        </div>
        <div class="room-facilities">
          ${room.facilities.slice(0, 3).map(f => `<span class="facility-item"><i class="fa-solid fa-check"></i> ${f}</span>`).join('')}
        </div>
        <div class="room-footer">
          <div class="room-price">
            <span class="price-amount">₹${room.price.toLocaleString('en-IN')}</span>
            <span class="price-period">per month</span>
          </div>
          <button class="btn btn-primary btn-sm open-detail-btn" data-room-id="${room.id}">
            View Details
          </button>
        </div>
      </div>
    </div>
  `).join('');

  initWishlist();
  attachDetailModalEvents();
}

/* =--------------------------------------------------------------------------
   5. ROOM DETAIL MODAL
   -------------------------------------------------------------------------- */
function initRoomModal() {
  attachDetailModalEvents();
}

function attachDetailModalEvents() {
  const detailBtns = document.querySelectorAll('.open-detail-btn');
  detailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const roomId = btn.getAttribute('data-room-id');
      const room = sampleRoomsData.find(r => r.id === roomId);
      if (room) openRoomDetailModal(room);
    });
  });
}

function openRoomDetailModal(room) {
  let modalBackdrop = document.getElementById('room-detail-modal');
  if (!modalBackdrop) {
    modalBackdrop = document.createElement('div');
    modalBackdrop.id = 'room-detail-modal';
    modalBackdrop.className = 'modal-backdrop';
    document.body.appendChild(modalBackdrop);
  }

  modalBackdrop.innerHTML = `
    <div class="modal-content">
      <button class="modal-close" onclick="closeRoomDetailModal()"><i class="fa-solid fa-xmark"></i></button>
      <div class="modal-body">
        <div style="height: 240px; border-radius: var(--radius-md); overflow: hidden; margin-bottom: 1.5rem; position: relative;">
          <img src="${room.image}" alt="${room.title}" style="width: 100%; height: 100%; object-fit: cover;">
          <div style="position: absolute; top: 1rem; left: 1rem; display: flex; gap: 0.5rem;">
            <span class="badge badge-verified"><i class="fa-solid fa-shield-halved"></i> CampusNest Verified</span>
            <span class="badge badge-gender">${room.gender} PG</span>
          </div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
          <div>
            <h2 style="font-size: 1.5rem; font-weight: 700; color: var(--dark-navy);">${room.title}</h2>
            <p style="color: var(--text-muted); font-size: 0.9rem;"><i class="fa-solid fa-location-dot" style="color: var(--primary-blue);"></i> ${room.location}</p>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 1.6rem; font-weight: 700; color: var(--primary-blue);">₹${room.price.toLocaleString('en-IN')}</div>
            <span style="font-size: 0.8rem; color: var(--text-muted);">/ month</span>
          </div>
        </div>

        <div style="background: var(--bg-light); border-radius: var(--radius-md); padding: 1rem; margin-bottom: 1.5rem; display: flex; gap: 1.5rem; align-items: center;">
          <div>
            <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">Target Campus</span>
            <strong style="font-size: 0.9rem; color: var(--dark-navy);">${room.college}</strong>
          </div>
          <div style="width: 1px; height: 30px; background: var(--border-light);"></div>
          <div>
            <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">Distance</span>
            <strong style="font-size: 0.9rem; color: var(--dark-navy);">${room.distance}</strong>
          </div>
          <div style="width: 1px; height: 30px; background: var(--border-light);"></div>
          <div>
            <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">Room Sharing</span>
            <strong style="font-size: 0.9rem; color: var(--dark-navy);">${room.type} Occupancy</strong>
          </div>
        </div>

        <h4 style="font-size: 1rem; font-weight: 600; color: var(--dark-navy); margin-bottom: 0.75rem;">Key Amenities & Facilities</h4>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; margin-bottom: 1.75rem;">
          ${room.facilities.map(f => `
            <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; color: var(--text-main);">
              <i class="fa-solid fa-circle-check" style="color: var(--success-green);"></i>
              <span>${f}</span>
            </div>
          `).join('')}
        </div>

        <div style="border-top: 1px solid var(--border-light); padding-top: 1.25rem; display: flex; align-items: center; justify-content: space-between;">
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <div style="width: 42px; height: 42px; border-radius: 50%; background: var(--primary-blue-light); color: var(--primary-blue); display: flex; align-items: center; justify-content: center; font-weight: 700;">
              ${room.owner.name.charAt(0)}
            </div>
            <div>
              <div style="font-weight: 600; font-size: 0.95rem; color: var(--dark-navy);">${room.owner.name}</div>
              <span style="font-size: 0.75rem; color: var(--success-green);"><i class="fa-solid fa-badge-check"></i> Verified Property Owner</span>
            </div>
          </div>
          <div style="display: flex; gap: 0.75rem;">
            <a href="tel:${room.owner.phone}" class="btn btn-secondary btn-sm" style="gap: 0.4rem;">
              <i class="fa-solid fa-phone"></i> Call Owner
            </a>
            <button class="btn btn-primary btn-sm" onclick="showToast('Owner notified! They will contact you shortly.', 'success')">
              <i class="fa-brands fa-whatsapp"></i> Chat Now
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  modalBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

window.closeRoomDetailModal = function() {
  const modalBackdrop = document.getElementById('room-detail-modal');
  if (modalBackdrop) {
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
};

/* =--------------------------------------------------------------------------
   6. AUTHENTICATION FORMS & VALIDATION
   -------------------------------------------------------------------------- */
function initAuthForms() {
  // Password Visibility Toggle
  const togglePassBtns = document.querySelectorAll('.toggle-password');
  togglePassBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      if (input) {
        if (input.type === 'password') {
          input.type = 'text';
          btn.classList.replace('fa-eye', 'fa-eye-slash');
        } else {
          input.type = 'password';
          btn.classList.replace('fa-eye-slash', 'fa-eye');
        }
      }
    });
  });

  // Student Login Form
  const loginForm = document.getElementById('student-login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value.trim();

      if (!email || !password) {
        showToast('Please fill in all required fields', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showToast('Please enter a valid college or personal email', 'error');
        return;
      }

      const submitBtn = loginForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<div class="spinner"></div> Signing In...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Login to CampusNest`;
        showToast('Welcome back! Login Successful.', 'success');
        setTimeout(() => { window.location.href = 'index.html'; }, 1200);
      }, 1500);
    });
  }

  // Student Registration Form
  const registerForm = document.getElementById('student-register-form');
  const passwordInput = document.getElementById('register-password');
  
  if (passwordInput) {
    passwordInput.addEventListener('input', () => {
      updatePasswordStrength(passwordInput.value);
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('reg-fullname').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const college = document.getElementById('reg-college').value;
      const pass = document.getElementById('register-password').value;
      const confirmPass = document.getElementById('reg-confirm-password').value;
      const terms = document.getElementById('reg-terms').checked;

      if (!fullName || !email || !phone || !college || !pass || !confirmPass) {
        showToast('Please fill out all registration fields.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showToast('Please provide a valid email address.', 'error');
        return;
      }

      if (phone.length < 10) {
        showToast('Phone number must be at least 10 digits.', 'error');
        return;
      }

      if (pass !== confirmPass) {
        showToast('Passwords do not match!', 'error');
        return;
      }

      if (!terms) {
        showToast('You must accept the Terms & Conditions.', 'error');
        return;
      }

      const submitBtn = registerForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<div class="spinner"></div> Registering Account...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Create CampusNest Account`;
        showSuccessRegistrationModal(fullName);
      }, 1500);
    });
  }
}

function updatePasswordStrength(password) {
  const bar = document.querySelector('.strength-bar');
  const text = document.querySelector('.strength-text');
  if (!bar || !text) return;

  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (password.length === 0) {
    bar.style.width = '0%';
    text.textContent = '';
    return;
  }

  if (score <= 2) {
    bar.style.width = '33%';
    bar.style.backgroundColor = 'var(--danger-red)';
    text.textContent = 'Weak Password';
    text.style.color = 'var(--danger-red)';
  } else if (score <= 4) {
    bar.style.width = '66%';
    bar.style.backgroundColor = 'var(--warning-amber)';
    text.textContent = 'Medium Strength';
    text.style.color = 'var(--warning-amber)';
  } else {
    bar.style.width = '100%';
    bar.style.backgroundColor = 'var(--success-green)';
    text.textContent = 'Strong Password';
    text.style.color = 'var(--success-green)';
  }
}

function showSuccessRegistrationModal(name) {
  let modal = document.getElementById('reg-success-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'reg-success-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content" style="max-width: 440px; text-align: center; padding: 2.5rem 1.5rem;">
      <div style="width: 70px; height: 70px; background: var(--success-bg); color: var(--success-green); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.2rem; margin: 0 auto 1.5rem auto;">
        <i class="fa-solid fa-check"></i>
      </div>
      <h2 style="font-size: 1.5rem; color: var(--dark-navy); margin-bottom: 0.5rem;">Registration Successful!</h2>
      <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.75rem;">Welcome to CampusNest, <strong>${name}</strong>! Your student profile has been created.</p>
      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        <a href="login.html" class="btn btn-primary btn-block">Proceed to Login</a>
        <a href="index.html" class="btn btn-secondary btn-block">Back to Home</a>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* =--------------------------------------------------------------------------
   7. TOAST NOTIFICATIONS
   -------------------------------------------------------------------------- */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let iconClass = 'fa-info-circle';
  if (type === 'success') iconClass = 'fa-circle-check';
  if (type === 'error') iconClass = 'fa-circle-exclamation';

  toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* =--------------------------------------------------------------------------
   8. SCROLL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.feature-card, .room-card, .stat-card, .testimonial-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });
}
