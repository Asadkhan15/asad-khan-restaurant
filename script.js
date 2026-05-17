/* =============================================
   ASAD KHAN RESTAURANT — LEGENDARY DESI KITCHEN
   Advanced Pro JavaScript
   ============================================= */

// ===== HERO SLIDESHOW =====
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
}
initHeroSlideshow();

// ===== 3D HERO MOUSE PARALLAX =====
const heroEl = document.querySelector('.hero');
if (heroEl) {
  heroEl.addEventListener('mousemove', (e) => {
    const rect = heroEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    const content = heroEl.querySelector('.hero-content');
    if (content) {
      content.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateZ(20px)`;
    }
    const slides = heroEl.querySelectorAll('.hero-slide');
    slides.forEach(s => {
      s.style.transform = `scale(1.05) translate(${x * -15}px, ${y * -10}px)`;
    });
  });
  heroEl.addEventListener('mouseleave', () => {
    const content = heroEl.querySelector('.hero-content');
    if (content) content.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
    heroEl.querySelectorAll('.hero-slide').forEach(s => s.style.transform = '');
  });
}

// ===== 3D TILT ON CARDS =====
function init3DTilt(selector, strength = 15) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${-y * strength}deg) rotateY(${x * strength}deg) translateY(-10px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
// Init tilt on stat cards and gallery cells
setTimeout(() => {
  init3DTilt('.stat-card', 12);
  init3DTilt('.gallery-cell', 8);
  init3DTilt('.feature-card', 10);
  init3DTilt('.val-card', 10);
}, 500);

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
    initReveal();
    animateStats();
  }, 2800);
});

// Loader particles
(function spawnParticles() {
  const container = document.getElementById('loaderParticles');
  if (!container) return;
  for (let i = 0; i < 35; i++) {
    const p = document.createElement('div');
    p.className = 'loader-particle';
    p.style.cssText = `left:${Math.random()*100}%;bottom:${Math.random()*30}%;--dur:${2+Math.random()*3}s;--delay:${Math.random()*3}s;width:${1+Math.random()*3}px;height:${1+Math.random()*3}px;`;
    container.appendChild(p);
  }
})();

// Loader percent counter
(function countUp() {
  const el = document.getElementById('loaderPercent');
  if (!el) return;
  let n = 0;
  const timer = setInterval(() => {
    n = Math.min(n + 100/((2300)/16), 100);
    el.textContent = Math.floor(n) + '%';
    if (n >= 100) clearInterval(timer);
  }, 16);
})();

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, follX = 0, follY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  follX += (mouseX - follX) * 0.1;
  follY += (mouseY - follY) * 0.1;
  follower.style.left = follX + 'px';
  follower.style.top = follY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .tab-btn, .gallery-cell, .menu-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    follower.style.opacity = '0.5';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.opacity = '1';
  });
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// NAV TOGGLE (Mobile)
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// ===== MULTI-PAGE NAVIGATION =====
function navigateTo(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target page
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Update nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-page') === pageId);
  });
  // Close mobile menu
  navLinks.classList.remove('open');
  // Re-init reveal for new page
  setTimeout(() => {
    initReveal();
    if (pageId === 'home') animateStats();
    if (pageId === 'menu') renderMenu('all');
    if (pageId === 'gallery') renderGallery();
    // Re-apply 3D tilt on new page
    init3DTilt('.stat-card', 12);
    init3DTilt('.gallery-cell', 8);
    init3DTilt('.feature-card', 10);
    init3DTilt('.val-card', 10);
  }, 100);
}

// NAV LINK CLICK
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const page = link.getAttribute('data-page');
    navigateTo(page);
  });
});

// ===== REVEAL ON SCROLL =====
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.style.getPropertyValue('--delay') || `${i * 0.08}s`;
        entry.target.style.transitionDelay = delay;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  reveals.forEach(el => observer.observe(el));
}

// ===== STATS COUNTER =====
function animateStats() {
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString() + (target >= 1000 ? '+' : target > 10 ? '+' : '');
    }, 16);
  });
}

// ===== MENU DATA =====
const menuItems = [
  // KARAHI
  { name: 'Peshawari Karahi', desc: 'Desi ghee aur taze masalo se bani asli Peshawari style. Ek baar khao toh yaad rahey.', price: 'Rs. 1,200', img: 'https://swaadirestaurant.com/wp-content/uploads/2023/10/SFS_Chicken_Karahi_001_zpcxz2-1536x1536.jpg', cat: 'karahi', badge: 'Best Seller' },
  { name: 'Lamb Karahi', desc: 'Bakre ka gosht, slow cooked until bilkul naram aur juicy. Har bite mein dil khush.', price: 'Rs. 1,800', img: 'https://tse4.mm.bing.net/th/id/OIP.r_PIvFJBcKwuvv65G1hdSgHaHa?pid=Api&h=220&P=0', cat: 'karahi', badge: '' },
  { name: 'White Karahi', desc: 'Cream aur dahi se bani special recipe — alag taste, alag hi level ka maza.', price: 'Rs. 1,400', img: 'https://tse2.mm.bing.net/th/id/OIP.6dZwDFxF9eS5htxggBIAPwHaD4?pid=Api&h=220&P=0', cat: 'karahi', badge: 'Chef Special' },
  // BBQ
  { name: 'Whole Sajji', desc: 'Raat bhar marinate, slow roasted — hamare baap ki original recipe. Simply legendary.', price: 'Rs. 3,500', img: 'https://img.freepik.com/premium-photo/closeup-whole-chicken-sajji-with-crispy-skin-tender-meat_1194840-4521.jpg?w=1060', cat: 'bbq', badge: 'Signature' },
  { name: 'Chapli Kabab', desc: 'Peshawari style flat kabab — bahar se crispy, andar se juicy. Street food ka king.', price: 'Rs. 250 each', img: 'https://i.ytimg.com/vi/r7uHBnio2vE/maxresdefault.jpg', cat: 'bbq', badge: 'Bestseller' },
  { name: 'Seekh Kabab', desc: 'Haath se bane seekh, charcoal ki khusboo ke saath — yeh taste machine nahi bana sakti.', price: 'Rs. 180 each', img: 'https://i.pinimg.com/originals/6b/20/3e/6b203eac916deb02cdee28cb5c68b060.webp', cat: 'bbq', badge: '' },
  { name: 'Tikka Platter', desc: 'Chicken, mutton aur prawn tikka ka collection. Perfect for sharing — ya akele bhi theek hai!', price: 'Rs. 2,200', img: 'https://i.ytimg.com/vi/1buiYyJZhCI/maxresdefault.jpg', cat: 'bbq', badge: '' },
  // BIRYANI
  { name: 'Dum Biryani', desc: 'Basmati chaawal, 40 masalay aur gosht — 2 ghante ki dum ki mehnat. Alag hi baat.', price: 'Rs. 900', img: 'https://vismaifood.com/storage/app/uploads/public/e12/7b7/127/thumb__700_0_0_0_auto.jpg', cat: 'biryani', badge: 'Must Try' },
  { name: 'Chicken Biryani', desc: 'Classic recipe, perfect spice balance — jo har age ka banda enjoy kare. Ghar jaisa.', price: 'Rs. 750', img: 'https://tse2.mm.bing.net/th/id/OIP.ZjvNx_squZ4dBIErCg7QaAHaEo?pid=Api&h=220&P=0', cat: 'biryani', badge: '' },
  { name: 'Prawn Biryani', desc: 'Koyla pe pakay jhingay aur sona chini chaawal — sea flavour ka alag hi level.', price: 'Rs. 1,300', img: 'https://tse3.mm.bing.net/th/id/OIP.jRCypTD9cj-RD8wtwXCszQHaHa?pid=Api&h=220&P=0', cat: 'biryani', badge: 'Premium' },
  // DRINKS
  { name: 'Special Lassi', desc: 'Full fat dahi, thodi cream, thoda love — Lahori style moti lassi. Bilkul authentic.', price: 'Rs. 250', img: 'https://kingpitaandrice.com/wp-content/uploads/2022/05/lahori-lassi.jpg', cat: 'drinks', badge: 'Famous' },
  { name: 'Kashmiri Chai', desc: 'Pink chai with badaam aur pista — winter ka best companion. Sardi ho ya garmi, jalti hai.', price: 'Rs. 200', img: 'https://www.saltanatrestaurant.com/uploads/product/65396607a77f8_kashmiri-pink-chai-1-featured.jpg', cat: 'drinks', badge: '' },
  { name: 'Fresh Lime Soda', desc: 'Limoo, namak, zara sugar aur cold soda — simple lekin itna refreshing.', price: 'Rs. 150', img: 'https://soufflebombay.com/wp-content/uploads/2017/06/Homemade-Lime-Soda.jpg', cat: 'drinks', badge: '' },
  // DESSERT
  { name: 'Shahi Tukray', desc: 'Doodh aur sugar ki meethi duniya mein doob jao — hamare dessert ka crown jewel.', price: 'Rs. 350', img: 'https://tse2.mm.bing.net/th/id/OIP.-XQ5VKIgltHFhmqwhOElHwHaFj?pid=Api&h=220&P=0', cat: 'dessert', badge: 'Royal' },
  { name: 'Kheer', desc: 'Raat bhar paka hua doodh aur chaawal — simple lekin bilkul perfect. Ammi wali feeling.', price: 'Rs. 250', img: 'https://tse4.mm.bing.net/th/id/OIP.wbQh0R3I2-oK6LyrWbC-mwHaHa?pid=Api&h=220&P=0', cat: 'dessert', badge: '' },
  { name: 'Gulab Jamun', desc: 'Garam garam, chasni mein doobe — 3 ka order karo, 6 khao. Koi nahi rok sakta.', price: 'Rs. 180', img: 'https://tse2.mm.bing.net/th/id/OIP.povaUd1_FMyb0x0mjclU8gHaHY?pid=Api&h=220&P=0', cat: 'dessert', badge: '' },
];

function renderMenu(category) {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  const filtered = category === 'all' ? menuItems : menuItems.filter(i => i.cat === category);
  grid.innerHTML = filtered.map((item, idx) => `
    <div class="menu-item reveal visible" style="animation-delay:${idx * 0.06}s">
      <div class="mi-photo" style="background-image:url('${item.img}')">
        <div class="mi-photo-overlay"></div>
        ${item.badge ? `<span class="mi-badge-top">${item.badge}</span>` : ''}
        <div class="mi-cat-tag">${item.cat.toUpperCase()}</div>
      </div>
      <div class="mi-body">
        <div class="mi-name">${item.name}</div>
        <div class="mi-desc">${item.desc}</div>
        <div class="mi-footer">
          <span class="mi-price">${item.price}</span>
          <button class="mi-order-btn">Order Now</button>
        </div>
      </div>
    </div>
  `).join('');
  // Apply 3D tilt to new menu items
  setTimeout(() => init3DTilt('.menu-item', 8), 100);
}

// MENU TABS — fixed to handle clicks on child spans too
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.getAttribute('data-cat');
    renderMenu(cat);
  }
});

// ORDER NOW — modal
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('mi-order-btn')) {
    const card = e.target.closest('.menu-item');
    const name  = card ? card.querySelector('.mi-name').textContent  : 'Dish';
    const price = card ? card.querySelector('.mi-price').textContent : '';
    showOrderModal(name, price);
  }
});

function showOrderModal(name, price) {
  // Remove existing modal
  const old = document.getElementById('orderModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'orderModal';
  modal.innerHTML = `
    <div class="om-backdrop" onclick="closeOrderModal()"></div>
    <div class="om-box">
      <button class="om-close" onclick="closeOrderModal()">✕</button>
      <div class="om-icon-wrap">
        <div class="om-ring"></div>
        <div class="om-check">✓</div>
      </div>
      <div class="om-tag">✦ Order Placed ✦</div>
      <h2 class="om-title">Shukriya!</h2>
      <p class="om-dish">${name}</p>
      <p class="om-price">${price}</p>
      <div class="om-divider"><span></span><span class="om-diamond">✦</span><span></span></div>
      <p class="om-msg">Aapka order successfully place ho gaya hai.<br>Hum jald tayar karte hain — thoda intezar farmaein!</p>
      <div class="om-steps">
        <div class="om-step active">
          <div class="om-step-icon">📋</div>
          <div class="om-step-label">Order Received</div>
        </div>
        <div class="om-step-line"></div>
        <div class="om-step">
          <div class="om-step-icon">👨‍🍳</div>
          <div class="om-step-label">Preparing</div>
        </div>
        <div class="om-step-line"></div>
        <div class="om-step">
          <div class="om-step-icon">🍽️</div>
          <div class="om-step-label">Ready to Serve</div>
        </div>
      </div>
      <div class="om-eta">
        <div class="om-eta-label">Estimated Time</div>
        <div class="om-eta-time" id="omTimer">25:00</div>
        <div class="om-eta-sub">Minutes</div>
      </div>
      <button class="om-btn" onclick="closeOrderModal()">Theek Hai, Shukriya! ✦</button>
      <p class="om-note">Koi masla ho toh humein call karein: <strong>+92 315 2575566</strong></p>
    </div>
  `;
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';

  // Animate steps with delay
  setTimeout(() => {
    const steps = modal.querySelectorAll('.om-step');
    steps.forEach((s, i) => {
      setTimeout(() => s.classList.add('active'), i * 600);
    });
  }, 500);

  // Countdown timer
  let seconds = 25 * 60;
  const timerEl = modal.querySelector('#omTimer');
  const countdown = setInterval(() => {
    seconds--;
    if (seconds <= 0) { clearInterval(countdown); return; }
    const m = String(Math.floor(seconds / 60)).padStart(2,'0');
    const s2 = String(seconds % 60).padStart(2,'0');
    if (timerEl) timerEl.textContent = `${m}:${s2}`;
  }, 1000);
  modal._countdown = countdown;

  // Entrance animation
  requestAnimationFrame(() => modal.querySelector('.om-box').classList.add('open'));
}

function closeOrderModal() {
  const modal = document.getElementById('orderModal');
  if (!modal) return;
  if (modal._countdown) clearInterval(modal._countdown);
  const box = modal.querySelector('.om-box');
  box.classList.remove('open');
  box.classList.add('closing');
  setTimeout(() => { modal.remove(); document.body.style.overflow = ''; }, 400);
}

// ===== GALLERY DATA — All uniform, more photos =====
const galleryItems = [
  { img: 'https://swaadirestaurant.com/wp-content/uploads/2023/10/SFS_Chicken_Karahi_001_zpcxz2-1536x1536.jpg',                              name: 'Peshawari Karahi',    desc: 'Desi ghee ki khusboo, asli masalay ka rang' },
  { img: 'https://img.freepik.com/premium-photo/closeup-whole-chicken-sajji-with-crispy-skin-tender-meat_1194840-4521.jpg?w=1060',          name: 'Whole Sajji',         desc: 'Poori raat ki mehnat ka nateeja' },
  { img: 'https://img.freepik.com/premium-photo/indian-chicken-biryani-spicy-chicken-biryani-food-photography-flying-food-black-background_875825-50413.jpg?w=2000', name: 'Dum Biryani', desc: '40 masalay, 2 ghante ki dum' },
  { img: 'https://i.pinimg.com/originals/6b/20/3e/6b203eac916deb02cdee28cb5c68b060.webp',                                                  name: 'Seekh Kabab',         desc: 'Haath se bane, dil se pakay' },
  { img: 'https://static.vecteezy.com/system/resources/previews/069/968/336/non_2x/traditional-pakistani-biryani-in-copper-handi-steam-rising-rich-colors-overhead-shot-restaurant-menu-photo.jpg', name: 'Traditional Handi', desc: 'Mitti ki handi mein pakay gosht' },
  { img: 'https://www.saltanatrestaurant.com/uploads/product/65396607a77f8_kashmiri-pink-chai-1-featured.jpg',                             name: 'Kashmiri Chai',       desc: 'Pink chai, Peshawar ki sard subah' },
  { img: 'https://kingpitaandrice.com/wp-content/uploads/2022/05/lahori-lassi.jpg',                                                        name: 'Lahori Lassi',        desc: 'Thick, creamy, bilkul mast' },
  { img: 'https://tse4.mm.bing.net/th/id/OIP.BQdgVSbBKIYm2MoZTT_bSAHaE7?pid=Api&h=220&P=0',                                              name: 'Our Kitchen',         desc: 'Jahan magic hota hai' },
  { img: 'https://loftsj.com/wp-content/uploads/2025/01/Loft-Private-Events-no-logo-1920x1080-103023-1030x579.jpg',                        name: 'Events & Dawats',     desc: 'Private events se dawat tak' },
  { img: 'https://tse4.mm.bing.net/th/id/OIP.r_PIvFJBcKwuvv65G1hdSgHaHa?pid=Api&h=220&P=0',                                              name: 'Lamb Karahi',         desc: 'Bakre ka gosht, slow cooked to perfection' },
  { img: 'https://i.ytimg.com/vi/r7uHBnio2vE/maxresdefault.jpg',                                                                           name: 'Chapli Kabab',        desc: 'Peshawari style — street food ka king' },
  { img: 'https://tse2.mm.bing.net/th/id/OIP.ZjvNx_squZ4dBIErCg7QaAHaEo?pid=Api&h=220&P=0',                                              name: 'Chicken Biryani',     desc: 'Classic recipe, ghar jaisa taste' },
  { img: 'https://soufflebombay.com/wp-content/uploads/2017/06/Homemade-Lime-Soda.jpg',                                                    name: 'Fresh Lime Soda',     desc: 'Refreshing aur zindagi bakhsh' },
  { img: 'https://tse2.mm.bing.net/th/id/OIP.-XQ5VKIgltHFhmqwhOElHwHaFj?pid=Api&h=220&P=0',                                              name: 'Shahi Tukray',        desc: 'Meethe ka crown jewel' },
  { img: 'https://tse2.mm.bing.net/th/id/OIP.povaUd1_FMyb0x0mjclU8gHaHY?pid=Api&h=220&P=0',                                              name: 'Gulab Jamun',         desc: 'Garam garam, chasni mein doobe' },
  { img: 'https://tse2.mm.bing.net/th/id/OIP.6dZwDFxF9eS5htxggBIAPwHaD4?pid=Api&h=220&P=0',                                              name: 'White Karahi',        desc: 'Cream aur dahi se bani — alag hi level' },
  { img: 'https://tse3.mm.bing.net/th/id/OIP.jRCypTD9cj-RD8wtwXCszQHaHa?pid=Api&h=220&P=0',                                              name: 'Prawn Biryani',       desc: 'Sea flavour ka alag hi maza' },
  { img: 'https://i.ytimg.com/vi/1buiYyJZhCI/maxresdefault.jpg',                                                                           name: 'Tikka Platter',       desc: 'Sharing ke liye perfect — ya akele!' },
  { img: 'https://tse4.mm.bing.net/th/id/OIP.wbQh0R3I2-oK6LyrWbC-mwHaHa?pid=Api&h=220&P=0',                                              name: 'Kheer',               desc: 'Ammi wali feeling, raat bhar pakay' },
  { img: 'https://d2e5ushqwiltxm.cloudfront.net/wp-content/uploads/sites/277/2023/01/10022927/Eden-Restaurant-1-1.jpg',                     name: 'Our Ambiance',        desc: 'Aayein aur feel karein hamare maahol ko' },
];

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = galleryItems.map((item, i) => `
    <div class="gallery-cell" onclick="openLightbox(${i})" style="animation-delay:${i*0.05}s">
      <div class="gc-bg gc-photo" style="background-image:url('${item.img}')"></div>
      <div class="gc-overlay">
        <div class="gc-zoom-icon">🔍</div>
        <div class="gc-label">${item.name}</div>
        <div class="gc-sub">${item.desc}</div>
      </div>
    </div>
  `).join('');
  setTimeout(() => init3DTilt('.gallery-cell', 6), 100);
}

function openLightbox(index) {
  const item = galleryItems[index];
  const lb = document.getElementById('lightbox');
  const content = document.getElementById('lbContent');
  content.innerHTML = `
    <div class="lb-img" style="background-image:url('${item.img}')"></div>
    <div class="lb-info">
      <div class="lb-name">${item.name}</div>
      <div class="lb-desc">${item.desc}</div>
    </div>
  `;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('lightbox')?.addEventListener('click', (e) => {
  if (e.target.id === 'lightbox') closeLightbox();
});

// ===== FORM SUBMIT — handled by showReserveConfirm below =====
// submitForm is defined later in the file


// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-content');
  const heroSection = document.getElementById('home');
  if (hero && heroSection && heroSection.classList.contains('active')) {
    const scroll = window.scrollY;
    hero.style.transform = `translateY(${scroll * 0.3}px)`;
    hero.style.opacity = `${1 - scroll / 600}`;
  }
});

// ===== INJECT LOGO & MENU IMAGE =====
(function() {
  function setLogos() {
    if (typeof LOGO_IMG !== 'undefined') {
      const navLogo    = document.getElementById('navLogoImg');
      const heroLogo   = document.getElementById('heroLogoImg');
      const loaderLogo = document.getElementById('loaderLogoImg');
      if (navLogo)    navLogo.src    = LOGO_IMG;
      if (heroLogo)   heroLogo.src   = LOGO_IMG;
      if (loaderLogo) loaderLogo.src = LOGO_IMG;
      // Set all page logos (menu, story, gallery, contact)
      document.querySelectorAll('.allPageLogo').forEach(img => { img.src = LOGO_IMG; });
    }

    // Menu poster + tab backgrounds
    if (typeof MENU_IMG !== 'undefined') {
      // Full poster image
      const poster = document.getElementById('menuPosterImg');
      if (poster) poster.src = MENU_IMG;

      // Tab bg spans — Sab Kuch, Karahi, BBQ
      ['tabBgAll','tabBgKarahi','tabBgBbq'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.backgroundImage = `url('${MENU_IMG}')`;
      });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setLogos);
  } else {
    setLogos();
  }
})();
document.addEventListener('DOMContentLoaded', () => {
  const karahi = document.getElementById('fc-karahi');
  const sajji  = document.getElementById('fc-sajji');
  const haleem = document.getElementById('fc-haleem');
  if (karahi) karahi.style.backgroundImage = `url('https://swaadirestaurant.com/wp-content/uploads/2023/10/SFS_Chicken_Karahi_001_zpcxz2-1536x1536.jpg')`;
  if (sajji)  sajji.style.backgroundImage  = `url('https://img.freepik.com/premium-photo/closeup-whole-chicken-sajji-with-crispy-skin-tender-meat_1194840-4521.jpg?w=1060')`;
  if (haleem) haleem.style.backgroundImage = `url('https://i.ytimg.com/vi/c_DzSwRx5CM/maxresdefault.jpg')`;
});

// ===== INIT ON LOAD =====
document.addEventListener('DOMContentLoaded', () => {
  renderMenu('all');
  renderGallery();
  // Hero reveal animation
  const lines = document.querySelectorAll('.hero-title .line');
  lines.forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(40px)';
    setTimeout(() => {
      line.style.transition = `opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)`;
      line.style.opacity = '1';
      line.style.transform = 'translateY(0)';
    }, 2400 + i * 150);
  });

  const reveals = ['.hero-badge', '.hero-desc', '.hero-actions'];
  reveals.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      setTimeout(() => {
        el.style.transition = `opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)`;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 2800 + i * 200);
    }
  });
});

// ===== MENU POSTER ZOOM =====
document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'menuPosterImg') {
    const lb = document.getElementById('lightbox');
    const content = document.getElementById('lbContent');
    if (lb && content && typeof MENU_IMG !== 'undefined') {
      content.innerHTML = `<img src="${MENU_IMG}" style="width:100%;border-radius:12px;display:block;" alt="Full Menu"/>`;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeLightbox(); closeOrderModal(); closeReserveConfirm(); }
});

// ===== RESERVE FORM SUBMISSION =====
function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const inputs = form.querySelectorAll('input, select, textarea');
  let name = '', phone = '', date = '', guests = '', note = '';
  inputs.forEach(inp => {
    if (inp.type === 'text')  name   = inp.value;
    if (inp.type === 'tel')   phone  = inp.value;
    if (inp.type === 'date')  date   = inp.value;
    if (inp.tagName === 'SELECT') guests = inp.value;
    if (inp.tagName === 'TEXTAREA') note = inp.value;
  });

  // Format date nicely
  let dateStr = date;
  try {
    const d = new Date(date);
    dateStr = d.toLocaleDateString('en-PK', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  } catch(err) {}

  showReserveConfirm({ name, phone, date: dateStr, guests, note });
  form.reset();
}

function showReserveConfirm({ name, phone, date, guests, note }) {
  const old = document.getElementById('reserveConfirm');
  if (old) old.remove();

  const refNum = 'AKR-' + Math.floor(10000 + Math.random() * 90000);

  const el = document.createElement('div');
  el.id = 'reserveConfirm';
  el.innerHTML = `
    <div class="rc-bg"></div>
    <div class="rc-particles" id="rcParticles"></div>
    <div class="rc-inner">

      <!-- LOGO -->
      <div class="rc-logo-wrap">
        <img class="rc-logo allPageLogo" src="${typeof LOGO_IMG !== 'undefined' ? LOGO_IMG : ''}" alt="AKR"/>
        <div class="rc-logo-ring"></div>
      </div>

      <!-- HEADER -->
      <div class="rc-tag">✦ Booking Confirmed ✦</div>
      <h1 class="rc-title">Marhaba,<br/><span class="rc-name">${name || 'Mehman'}!</span></h1>
      <p class="rc-subtitle">Aapka table successfully reserve ho gaya hai.<br/>Hum aapka intezar karengy!</p>

      <!-- TICKET CARD -->
      <div class="rc-ticket">
        <div class="rc-ticket-top">
          <div class="rc-ticket-logo-text">ASAD KHAN RESTAURANT</div>
          <div class="rc-ref">${refNum}</div>
        </div>
        <div class="rc-ticket-divider">
          <div class="rc-notch left"></div>
          <div class="rc-dots"></div>
          <div class="rc-notch right"></div>
        </div>
        <div class="rc-ticket-body">
          <div class="rc-detail">
            <div class="rc-detail-icon">👤</div>
            <div>
              <div class="rc-detail-label">Naam</div>
              <div class="rc-detail-val">${name || '—'}</div>
            </div>
          </div>
          <div class="rc-detail">
            <div class="rc-detail-icon">📅</div>
            <div>
              <div class="rc-detail-label">Taareekh</div>
              <div class="rc-detail-val">${date || '—'}</div>
            </div>
          </div>
          <div class="rc-detail">
            <div class="rc-detail-icon">👥</div>
            <div>
              <div class="rc-detail-label">Mehman</div>
              <div class="rc-detail-val">${guests || '—'}</div>
            </div>
          </div>
          <div class="rc-detail">
            <div class="rc-detail-icon">📞</div>
            <div>
              <div class="rc-detail-label">Phone</div>
              <div class="rc-detail-val">${phone || '—'}</div>
            </div>
          </div>
          ${note ? `
          <div class="rc-detail full">
            <div class="rc-detail-icon">📝</div>
            <div>
              <div class="rc-detail-label">Khaas Request</div>
              <div class="rc-detail-val">${note}</div>
            </div>
          </div>` : ''}
        </div>
        <div class="rc-ticket-footer">
          <div class="rc-barcode"></div>
          <div class="rc-ticket-branch">Peshawar · Lahore · Islamabad · Karachi</div>
        </div>
      </div>

      <!-- STATUS STEPS -->
      <div class="rc-steps">
        <div class="rc-step rc-step-done">
          <div class="rc-step-circle">✓</div>
          <div class="rc-step-label">Booking<br/>Received</div>
        </div>
        <div class="rc-step-bar active"></div>
        <div class="rc-step rc-step-pending" id="rcStep2">
          <div class="rc-step-circle">2</div>
          <div class="rc-step-label">Team<br/>Confirm</div>
        </div>
        <div class="rc-step-bar" id="rcBar2"></div>
        <div class="rc-step rc-step-pending" id="rcStep3">
          <div class="rc-step-circle">3</div>
          <div class="rc-step-label">Table<br/>Ready</div>
        </div>
      </div>

      <!-- INFO BOX -->
      <div class="rc-info-box">
        <div class="rc-info-item">📍 <span>Qissa Khwani Bazaar, Peshawar</span></div>
        <div class="rc-info-item">📞 <span>+92 315 2575566</span></div>
        <div class="rc-info-item">✉️ <span>asadkpeshawar4@gmail.com</span></div>
        <div class="rc-info-item">⏰ <span>10:00 AM – 11:00 PM · Har Roz</span></div>
      </div>

      <!-- BUTTONS -->
      <div class="rc-btns">
        <button class="rc-btn-primary" onclick="closeReserveConfirm()">Ghar Ja Kar Wait Karta Hoon ✦</button>
        <button class="rc-btn-ghost" onclick="navigateTo('menu'); closeReserveConfirm();">Menu Dekhein</button>
      </div>

      <p class="rc-note">Confirmation SMS aapke <strong>${phone || 'number'}</strong> pe bhej di gayi hai</p>
    </div>
  `;

  document.body.appendChild(el);
  document.body.style.overflow = 'hidden';

  // Spawn confetti particles
  const pContainer = el.querySelector('#rcParticles');
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'rc-particle';
    const colors = ['#C9A84C','#E8CC7E','#8B1A1A','#C0392B','#fff','#FFD700'];
    p.style.cssText = `
      left:${Math.random()*100}%;
      top:${-10 + Math.random()*20}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      width:${4+Math.random()*6}px;
      height:${4+Math.random()*6}px;
      border-radius:${Math.random()>0.5?'50%':'2px'};
      --vx:${(Math.random()-0.5)*3}px;
      --dur:${2+Math.random()*3}s;
      --delay:${Math.random()*2}s;
      animation: rcConfetti var(--dur) var(--delay) ease-in forwards;
    `;
    pContainer.appendChild(p);
  }

  // Animate steps
  setTimeout(() => el.querySelector('#rcStep2')?.classList.add('rc-step-done'), 1200);
  setTimeout(() => el.querySelector('#rcBar2')?.classList.add('active'), 1400);
  setTimeout(() => el.querySelector('#rcStep3')?.classList.add('rc-step-done'), 2000);

  // Apply 3D tilt to ticket
  setTimeout(() => init3DTilt('.rc-ticket', 6), 300);

  // Entrance
  requestAnimationFrame(() => el.classList.add('rc-open'));
}

function closeReserveConfirm() {
  const el = document.getElementById('reserveConfirm');
  if (!el) return;
  el.classList.remove('rc-open');
  el.classList.add('rc-closing');
  setTimeout(() => { el.remove(); document.body.style.overflow = ''; }, 500);
}

// ===== GLOBAL 3D — Applied to ALL pages on init and navigation =====
function initAll3D() {
  // Cards
  init3DTilt('.stat-card', 12);
  init3DTilt('.gallery-cell', 6);
  init3DTilt('.feature-card', 10);
  init3DTilt('.val-card', 10);
  init3DTilt('.menu-item', 8);
  init3DTilt('.tl-content', 5);
  init3DTilt('.contact-form-wrap', 5);
  init3DTilt('.branch-item', 8);
  init3DTilt('.info-item', 6);
  init3DTilt('.footer-links', 4);
  init3DTilt('.rc-ticket', 6);

  // Page hero 3D text parallax
  document.querySelectorAll('.page-hero').forEach(ph => {
    ph.addEventListener('mousemove', (e) => {
      const rect = ph.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      const h1 = ph.querySelector('h1');
      const p  = ph.querySelector('p');
      const logo = ph.querySelector('.page-logo-img');
      if (h1) h1.style.transform = `perspective(600px) rotateY(${x*10}deg) rotateX(${-y*6}deg) translateZ(30px)`;
      if (p)  p.style.transform  = `perspective(600px) rotateY(${x*5}deg)  rotateX(${-y*3}deg) translateZ(15px)`;
      if (logo) logo.style.transform = `perspective(600px) rotateY(${x*15}deg) rotateX(${-y*10}deg) scale(1.08)`;
    });
    ph.addEventListener('mouseleave', () => {
      const h1 = ph.querySelector('h1');
      const p  = ph.querySelector('p');
      const logo = ph.querySelector('.page-logo-img');
      if (h1) h1.style.transform = '';
      if (p)  p.style.transform  = '';
      if (logo) logo.style.transform = '';
    });
  });

  // Floating 3D on section headers
  document.querySelectorAll('.section-header h2').forEach(h => {
    h.style.transition = 'transform 0.3s ease';
    h.closest('.section-header')?.addEventListener('mousemove', (e) => {
      const rect = h.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      h.style.transform = `perspective(500px) rotateY(${x*8}deg) translateZ(10px)`;
    });
    h.closest('.section-header')?.addEventListener('mouseleave', () => {
      h.style.transform = '';
    });
  });
}

// Run 3D on every page navigation
const _origNavigateTo = navigateTo;
window.navigateTo = function(pageId) {
  _origNavigateTo(pageId);
  setTimeout(initAll3D, 200);
};

// Run on first load
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(initAll3D, 300);
});
