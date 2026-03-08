/* ===== DastarKhwan — Homepage JS ===== */

const cooksData = [
    {
        id: 1, name: "Ammi Rashida", city: "Lahore", cuisine: "Punjabi",
        specialty: "Punjabi Home Cooking", rating: 4.9, reviews: 342,
        price: 280, emoji: "👩‍🍳", available: true, slots: 85,
        quote: "My daal makhani will remind you of your mother's kitchen",
        badges: ["verified", "top-rated"], delivery: "11am–1pm"
    },
    {
        id: 2, name: "Nadia's Kitchen", city: "Karachi", cuisine: "Sindhi",
        specialty: "Sindhi & Coastal Cuisine", rating: 4.8, reviews: 287,
        price: 320, emoji: "🧕", available: true, slots: 60,
        quote: "Authentic Sindhi biryani and sai bhaji, made fresh every morning",
        badges: ["verified"], delivery: "12pm–2pm"
    },
    {
        id: 3, name: "Zubeda Aapa", city: "Islamabad", cuisine: "Diet",
        specialty: "Diet & Healthy Meals", rating: 4.7, reviews: 198,
        price: 420, emoji: "🌿", available: true, slots: 40,
        quote: "Nutritionist-approved tiffins for your health goals",
        badges: ["verified", "diet"], delivery: "10am–12pm"
    },
    {
        id: 4, name: "Farrukh Home Bites", city: "Rawalpindi", cuisine: "Peshawari",
        specialty: "Peshawari & Frontier Food", rating: 4.9, reviews: 415,
        price: 350, emoji: "🥩", available: false, slots: 100,
        quote: "Chapli kebab and karahi the way it's made in KPK",
        badges: ["verified", "top-rated"], delivery: "1pm–3pm"
    },
    {
        id: 5, name: "Mehri's Dastarkhan", city: "Multan", cuisine: "Saraiki",
        specialty: "Saraiki Cuisine", rating: 4.8, reviews: 223,
        price: 260, emoji: "🍲", available: true, slots: 50,
        quote: "Multani sohan halwa and desi ghost cooked on wood fire",
        badges: ["verified"], delivery: "12pm–2pm"
    },
    {
        id: 6, name: "Samina Baji's Box", city: "Faisalabad", cuisine: "Punjabi",
        specialty: "Budget Office Tiffins", rating: 4.6, reviews: 534,
        price: 220, emoji: "📦", available: true, slots: 30,
        quote: "Filling, affordable, and always on time — perfect for office workers",
        badges: ["verified", "budget"], delivery: "11am–1pm"
    },
    {
        id: 7, name: "Ghar Wali Biryani", city: "Karachi", cuisine: "Biryani",
        specialty: "Biryani & Rice Dishes", rating: 5.0, reviews: 698,
        price: 300, emoji: "🍛", available: true, slots: 90,
        quote: "No restaurant biryani compares — this is the real thing",
        badges: ["verified", "top-rated"], delivery: "12pm–2pm"
    },
    {
        id: 8, name: "Tastes of Quetta", city: "Quetta", cuisine: "Balochi",
        specialty: "Balochi BBQ & Sajji", rating: 4.7, reviews: 167,
        price: 480, emoji: "🔥", available: true, slots: 70,
        quote: "Traditional Balochi sajji and dampukht delivered to your door",
        badges: ["verified"], delivery: "6pm–8pm"
    },
    {
        id: 9, name: "Mrs. Iqbal's Tiffin", city: "Lahore", cuisine: "Kids",
        specialty: "School & Kids Meals", rating: 4.8, reviews: 312,
        price: 200, emoji: "🎒", available: true, slots: 45,
        quote: "Healthy, fun lunch boxes that kids actually finish",
        badges: ["verified", "kids"], delivery: "7am–9am"
    },
    {
        id: 10, name: "Hina's Healthy Bites", city: "Islamabad", cuisine: "Keto",
        specialty: "Keto & Low-Carb Desi Food", rating: 4.9, reviews: 241,
        price: 500, emoji: "💚", available: false, slots: 95,
        quote: "Desi flavors without the guilt — keto-friendly Pakistani meals",
        badges: ["verified", "keto"], delivery: "10am–12pm"
    }
];

function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    let html = '';
    for (let i = 0; i < full; i++) html += '<i class="fas fa-star"></i>';
    if (half) html += '<i class="fas fa-star-half-alt"></i>';
    return `<div class="stars">${html}<span>${rating} (${(Math.floor(Math.random() * 300) + 100)})</span></div>`;
}

function renderCookCard(cook) {
    const gradients = [
        'linear-gradient(135deg, #E8610A, #F4A825)',
        'linear-gradient(135deg, #2D6A4F, #3D8A67)',
        'linear-gradient(135deg, #7B3F00, #E8610A)',
        'linear-gradient(135deg, #1a3a2a, #2D6A4F)',
        'linear-gradient(135deg, #8B4513, #F4A825)',
        'linear-gradient(135deg, #2C1A0E, #7B3F00)',
    ];
    const gradient = gradients[cook.id % gradients.length];
    return `
    <div class="cook-card reveal">
      <div class="cook-card-img">
        <div class="placeholder-img" style="background:${gradient}; display:flex;align-items:center;justify-content:center;font-size:4rem;color:rgba(255,255,255,0.9);">${cook.emoji}</div>
        <div class="cook-card-badge">
          <span class="avail-badge ${cook.available ? 'avail-open' : 'avail-full'}">
            <span class="dot"></span>${cook.available ? 'Taking Orders' : 'Full Today'}
          </span>
        </div>
      </div>
      <div class="cook-card-body">
        <h3>${cook.name}</h3>
        <div class="location"><i class="fas fa-map-marker-alt"></i> ${cook.city}</div>
        <div class="cook-card-specialty">${cook.specialty}</div>
        ${renderStars(cook.rating)}
        <div style="margin-top:8px;">
          <div class="cook-card-price">PKR ${cook.price}<span>/meal</span></div>
        </div>
        <p style="font-size:0.8rem; color:var(--text-muted); margin-top:10px; font-style:italic;">"${cook.quote}"</p>
        <div class="slot-bar-wrap" style="margin-top:12px;">
          <div class="slot-bar-label">
            <span>🕐 Delivery: ${cook.delivery}</span>
            <span>${cook.slots}% slots filled</span>
          </div>
          <div class="slot-bar">
            <div class="slot-bar-fill" style="width:${cook.slots}%"></div>
          </div>
        </div>
      </div>
      <div class="cook-card-footer">
        <a href="cook-profile.html?id=${cook.id}" class="btn btn-outline-accent btn-sm">View Menu</a>
        <a href="cook-profile.html?id=${cook.id}" class="btn btn-primary btn-sm">Subscribe</a>
      </div>
    </div>
  `;
}

/* Render Featured Cooks */
const grid = document.getElementById('featured-cooks-grid');
if (grid) {
    grid.innerHTML = cooksData.map(c => renderCookCard(c)).join('');
    // Re-observe new elements for scroll reveal
    document.querySelectorAll('.cook-card.reveal').forEach(el => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
        }, { threshold: 0.1 });
        observer.observe(el);
    });
}

/* Animated Counters */
function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = target >= 1000 ? Math.floor(current).toLocaleString() + '+' : Math.floor(current) + (el.parentElement.querySelector('.stat-label') ? '' : '+');
    }, 16);
}
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            animateCounter(e.target);
            counterObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* Testimonials Carousel */
const track = document.getElementById('testimonials-track');
const dots = document.querySelectorAll('.carousel-dot');
let currentSlide = 0;
const cards = track ? track.querySelectorAll('.testimonial-card') : [];
const totalSlides = cards.length;

function getVisibleCount() {
    return window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
}
function goToSlide(n) {
    const max = totalSlides - getVisibleCount();
    currentSlide = Math.max(0, Math.min(n, max));
    const cardWidth = cards[0] ? cards[0].offsetWidth + 24 : 0;
    track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}
document.getElementById('next-test')?.addEventListener('click', () => goToSlide(currentSlide + 1));
document.getElementById('prev-test')?.addEventListener('click', () => goToSlide(currentSlide - 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));
let autoSlide = setInterval(() => goToSlide((currentSlide + 1) % Math.max(1, totalSlides - getVisibleCount() + 1)), 5000);
track?.addEventListener('mouseenter', () => clearInterval(autoSlide));
track?.addEventListener('mouseleave', () => { autoSlide = setInterval(() => goToSlide((currentSlide + 1) % Math.max(1, totalSlides - getVisibleCount() + 1)), 5000); });

/* Newsletter Form */
const nlForm = document.getElementById('newsletter-form');
if (nlForm) {
    nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = nlForm.querySelector('button');
        btn.innerHTML = '✓ Subscribed!';
        btn.style.background = 'rgba(255,255,255,0.3)';
        setTimeout(() => { btn.innerHTML = 'Subscribe <i class="fas fa-arrow-right"></i>'; btn.style.background = ''; nlForm.reset(); }, 3000);
    });
}

// Export cooksData for other pages
window.cooksData = cooksData;
window.renderCookCard = renderCookCard;
