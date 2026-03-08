/* ===== DastarKhwan — Meal Plans JS ===== */

const plans = [
    {
        icon: "🍚", name: "Basic Tiffin", desc: "Perfect for a light, satisfying meal",
        basePrice: 250, popular: false,
        features: ["1 curry (daal or sabzi)", "Fresh roti or rice", "Water bottle", "On-time delivery", "Halal certified"],
        color: "var(--accent)"
    },
    {
        icon: "🍱", name: "Standard Tiffin", desc: "Our most popular everyday tiffin",
        basePrice: 380, popular: true,
        features: ["2 curries (meat + sabzi)", "Roti + rice both", "Fresh salad (kachumber)", "Chutney & pickles", "Halal certified"],
        color: "var(--primary)"
    },
    {
        icon: "👑", name: "Premium Tiffin", desc: "A complete homemade dining experience",
        basePrice: 550, popular: false,
        features: ["3 full dishes", "Roti + rice + papad", "Dessert (kheer or halwa)", "Cold drink included", "Priority delivery"],
        color: "var(--cta)"
    },
    {
        icon: "🥗", name: "Diet Plan", desc: "Nutritionist-approved clean eating",
        basePrice: 450, popular: false,
        features: ["Grilled protein (chicken/fish)", "Fresh green salad", "Vegetable soup", "Calorie-counted meals", "Macro tracking sheet"],
        color: "var(--accent)"
    },
    {
        icon: "📅", name: "Weekly Bundle", desc: "5-day meal plan, hassle-free",
        basePrice: 3200, popular: false,
        features: ["5 days × 2 meals/day", "Varied menu daily", "Free delivery", "WhatsApp menu updates", "Pause/skip anytime"],
        color: "var(--primary)", isWeekly: true
    },
];

let currentMode = 'daily';

function renderPricing(mode) {
    currentMode = mode;
    const grid = document.getElementById('pricing-grid');
    grid.innerHTML = plans.map(p => {
        let price = p.basePrice;
        let unit = '/meal';
        if (p.isWeekly) {
            unit = '/week';
            if (mode === 'monthly') { price = p.basePrice * 4; unit = '/month'; }
        } else {
            if (mode === 'weekly') { price = Math.round(p.basePrice * 5 * 0.9); unit = '/week'; }
            if (mode === 'monthly') { price = Math.round(p.basePrice * 22 * 0.85); unit = '/month'; }
        }
        return `
      <div class="pricing-card ${p.popular ? 'popular' : ''} reveal">
        <div class="pricing-icon">${p.icon}</div>
        <h3>${p.name}</h3>
        <p style="color:var(--text-muted);font-size:0.85rem;">${p.desc}</p>
        <div class="price">PKR ${price.toLocaleString()}</div>
        <div class="price-unit">${unit} ${mode !== 'daily' && !p.isWeekly ? '<span style="background:rgba(45,106,79,0.1);color:var(--accent);font-size:0.72rem;padding:2px 8px;border-radius:50px;margin-left:4px;font-weight:600;">' + (mode === 'weekly' ? '10% off' : '15% off') + '</span>' : ''}</div>
        <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
        <a href="browse-cooks.html" class="btn ${p.popular ? 'btn-primary' : 'btn-outline-accent'}">
          ${p.popular ? '🌟 Order This Plan' : 'Get Started'}
        </a>
      </div>`;
    }).join('');

    // Re-observe for animations
    document.querySelectorAll('.pricing-card.reveal').forEach(el => {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
        }, { threshold: 0.1 });
        obs.observe(el);
    });
}

// Toggle
document.querySelectorAll('#main-toggle button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#main-toggle button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderPricing(btn.dataset.plan);
    });
});

// Bulk form
document.getElementById('bulk-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('bulk-submit');
    btn.innerHTML = '✓ Inquiry Sent!';
    btn.style.background = 'var(--accent)';
    setTimeout(() => { btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Inquiry'; btn.style.background = ''; e.target.reset(); }, 3000);
});

renderPricing('daily');
