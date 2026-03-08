/* ===== DastarKhwan — Cook Profile JS ===== */

const cooksData = [
    { id: 1, name: "Ammi Rashida", city: "Lahore", cuisine: "Punjabi", specialty: "Punjabi Home Cooking", rating: 4.9, reviews: 342, price: 280, emoji: "👩‍🍳", available: true, slots: 85, quote: "My daal makhani will remind you of your mother's kitchen", bio: "Ammi Rashida has been cooking for over 30 years. A mother of 5, she brings the authentic warmth of a Punjabi home kitchen to every tiffin box. Her signature daal makhani and aloo gosht are legendary in her neighbourhood.", experience: 30, badges: ["verified", "top-rated"], delivery: "11am–1pm", gradient: "linear-gradient(135deg,#E8610A,#F4A825)" },
    { id: 2, name: "Nadia's Kitchen", city: "Karachi", cuisine: "Sindhi", specialty: "Sindhi & Coastal Cuisine", rating: 4.8, reviews: 287, price: 320, emoji: "🧕", available: true, slots: 60, quote: "Authentic Sindhi biryani and sai bhaji, made fresh every morning", bio: "Born and raised in Hyderabad, Nadia brings the true taste of Sindh to Karachi doorsteps. Her recipes have been passed down three generations, and every meal carries the warmth of coastal Pakistani cooking.", experience: 15, badges: ["verified"], delivery: "12pm–2pm", gradient: "linear-gradient(135deg,#2D6A4F,#3D8A67)" },
    { id: 3, name: "Zubeda Aapa", city: "Islamabad", cuisine: "Diet", specialty: "Diet & Healthy Meals", rating: 4.7, reviews: 198, price: 420, emoji: "🌿", available: true, slots: 40, quote: "Nutritionist-approved tiffins for your health goals", bio: "A certified nutritionist and passionate home cook, Zubeda creates meals that are both nourishing and delicious. Each meal plan is designed to meet dietary goals without sacrificing the flavors you love.", experience: 10, badges: ["verified", "diet"], delivery: "10am–12pm", gradient: "linear-gradient(135deg,#1a3a2a,#2D6A4F)" },
    { id: 4, name: "Farrukh Home Bites", city: "Rawalpindi", cuisine: "Peshawari", specialty: "Peshawari & Frontier Food", rating: 4.9, reviews: 415, price: 350, emoji: "🥩", available: false, slots: 100, quote: "Chapli kebab and karahi the way it's made in KPK", bio: "Originally from Peshawar, Farrukh brings the bold, hearty flavors of the Frontier to Rawalpindi tables. His chapli kebab is prepared with freshly ground spices every morning.", experience: 20, badges: ["verified", "top-rated"], delivery: "1pm–3pm", gradient: "linear-gradient(135deg,#7B3F00,#E8610A)" },
    { id: 5, name: "Mehri's Dastarkhan", city: "Multan", cuisine: "Saraiki", specialty: "Saraiki Cuisine", rating: 4.8, reviews: 223, price: 260, emoji: "🍲", available: true, slots: 50, quote: "Multani sohan halwa and desi ghost cooked on wood fire", bio: "Mehri has cooked on wood fire for 25 years, preserving ancient Multani recipes that are increasingly rare. Her wood-fire desi ghost is a weekend favourite for families across Multan.", experience: 25, badges: ["verified"], delivery: "12pm–2pm", gradient: "linear-gradient(135deg,#8B4513,#F4A825)" },
    { id: 6, name: "Samina Baji's Box", city: "Faisalabad", cuisine: "Punjabi", specialty: "Budget Office Tiffins", rating: 4.6, reviews: 534, price: 220, emoji: "📦", available: true, slots: 30, quote: "Filling, affordable, and always on time", bio: "Samina understands the needs of working people — a hearty, affordable, punctual tiffin. She prepares up to 150 tiffins daily with the help of her daughters, serving factories and offices across Faisalabad.", experience: 12, badges: ["verified", "budget"], delivery: "11am–1pm", gradient: "linear-gradient(135deg,#2C1A0E,#7B3F00)" },
    { id: 7, name: "Ghar Wali Biryani", city: "Karachi", cuisine: "Biryani", specialty: "Biryani & Rice Dishes", rating: 5.0, reviews: 698, price: 300, emoji: "🍛", available: true, slots: 90, quote: "No restaurant biryani compares — this is the real thing", bio: "Best biryani in Karachi — this is not a boast, it's a customer consensus. Prepared with aged basmati, whole spices, and slow-cooked meat, this biryani has a 5-star rating and a waiting list every weekend.", experience: 18, badges: ["verified", "top-rated"], delivery: "12pm–2pm", gradient: "linear-gradient(135deg,#E8610A,#F4A825)" },
    { id: 8, name: "Tastes of Quetta", city: "Quetta", cuisine: "Balochi", specialty: "Balochi BBQ & Sajji", rating: 4.7, reviews: 167, price: 480, emoji: "🔥", available: true, slots: 70, quote: "Traditional Balochi sajji and dampukht delivered to your door", bio: "Authentic Balochi cuisine prepared with traditional methods. Our sajji is marinated for 24 hours and cooked in a clay oven, while dampukht is slow-cooked underground as per ancient Balochi custom.", experience: 22, badges: ["verified"], delivery: "6pm–8pm", gradient: "linear-gradient(135deg,#1a3a2a,#2D6A4F)" },
    { id: 9, name: "Mrs. Iqbal's Tiffin", city: "Lahore", cuisine: "Kids", specialty: "School & Kids Meals", rating: 4.8, reviews: 312, price: 200, emoji: "🎒", available: true, slots: 45, quote: "Healthy, fun lunch boxes that kids actually finish", bio: "A teacher-turned-cook, Mrs. Iqbal knows what kids like. Each lunch box is nutritionally balanced, fun to open, and made without artificial colors or preservatives. 95% of kids ask for seconds!", experience: 8, badges: ["verified", "kids"], delivery: "7am–9am", gradient: "linear-gradient(135deg,#8B4513,#F4A825)" },
    { id: 10, name: "Hina's Healthy Bites", city: "Islamabad", cuisine: "Keto", specialty: "Keto & Low-Carb Desi Food", rating: 4.9, reviews: 241, price: 500, emoji: "💚", available: false, slots: 95, quote: "Desi flavors without the guilt — keto-friendly Pakistani meals", bio: "Hina lost 15 kg following a keto diet and decided to make it easy for others. All meals are macro-tracked, low-carb, and bursting with desi flavors — proving you don't have to sacrifice taste for health.", experience: 6, badges: ["verified", "keto"], delivery: "10am–12pm", gradient: "linear-gradient(135deg,#2D6A4F,#3D8A67)" }
];

const weekMenus = {
    default: [
        [{ emoji: "🍚", name: "Dal Chawal", desc: "Comfort lentils with fluffy rice" }, { emoji: "🍞", name: "Fresh Roti", desc: "Hand-made wheat roti" }, { emoji: "🥗", name: "Kachumber Salad", desc: "Fresh vegetable salad" }],
        [{ emoji: "🥩", name: "Aloo Gosht", desc: "Potato & mutton curry" }, { emoji: "🍞", name: "Roti & Naan", desc: "Fresh bread basket" }, { emoji: "🥛", name: "Lassi", desc: "Sweet chilled yogurt drink" }],
        [{ emoji: "🍗", name: "Chicken Karahi", desc: "Tawa-cooked spicy karahi" }, { emoji: "🍚", name: "Zeera Rice", desc: "Cumin-infused basmati" }, { emoji: "🥗", name: "Raita", desc: "Yogurt dip with herbs" }],
        [{ emoji: "🫘", name: "Chana Masala", desc: "Spiced chickpea curry" }, { emoji: "🍳", name: "Egg Paratha", desc: "Crispy stuffed flatbread" }, { emoji: "🧅", name: "Pickles & Chutney", desc: "House-made condiments" }],
        [{ emoji: "🍛", name: "Beef Biryani", desc: "Fragrant slow-cooked biryani" }, { emoji: "🥗", name: "Side Salad", desc: "Onion & tomato salad" }, { emoji: "🍋", name: "Raita", desc: "Mint yogurt dip" }],
        [{ emoji: "🍖", name: "Mutton Paya", desc: "Slow-cooked trotters" }, { emoji: "🍞", name: "Sheermal", desc: "Sweet saffron flatbread" }, { emoji: "🎋", name: "Halwa", desc: "Semolina sweet" }],
        [{ emoji: "🐟", name: "Fish Karahi", desc: "Spiced river fish curry" }, { emoji: "🍚", name: "Pulao", desc: "Aromatic rice pilaf" }, { emoji: "🥬", name: "Bhindi Masala", desc: "Okra stir-fry" }],
    ]
};

function renderStars(rating, large = false) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    let html = '';
    const sz = large ? '1rem' : '0.85rem';
    for (let i = 0; i < full; i++) html += `<i class="fas fa-star" style="font-size:${sz}"></i>`;
    if (half) html += `<i class="fas fa-star-half-alt" style="font-size:${sz}"></i>`;
    return `<div class="stars">${html}<span style="font-size:${large ? '1.1rem' : '0.85rem'}">${rating}</span></div>`;
}

function getQueryParam(key) {
    return new URLSearchParams(window.location.search).get(key);
}

const cookId = parseInt(getQueryParam('id')) || 1;
const cook = cooksData.find(c => c.id === cookId) || cooksData[0];

// Update page title
document.title = `${cook.name} — DastarKhwan`;

// Render Profile Card
document.getElementById('profile-card-main').innerHTML = `
  <div class="profile-avatar" style="background:${cook.gradient};display:flex;align-items:center;justify-content:center;font-size:4rem;">${cook.emoji}</div>
  <div style="flex:1;">
    <div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div>
        <h1 style="font-size:1.8rem; margin-bottom:6px;">${cook.name}</h1>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:12px;"><i class="fas fa-map-marker-alt" style="color:var(--primary)"></i> ${cook.city} &nbsp;|&nbsp; <i class="fas fa-clock" style="color:var(--primary)"></i> ${cook.delivery} delivery &nbsp;|&nbsp; <i class="fas fa-history" style="color:var(--primary)"></i> ${cook.experience}+ years experience</p>
        <div class="profile-badges">
          ${cook.badges.includes('verified') ? '<span class="badge badge-green">✅ Verified Cook</span>' : ''}
          ${cook.badges.includes('top-rated') ? '<span class="badge badge-yellow">⭐ Top Rated</span>' : ''}
          ${cook.badges.includes('diet') ? '<span class="badge badge-green">🥗 Healthy Meals</span>' : ''}
          ${cook.badges.includes('keto') ? '<span class="badge badge-green">💚 Keto Friendly</span>' : ''}
          ${cook.badges.includes('kids') ? '<span class="badge badge-orange">🎒 Kids Meals</span>' : ''}
          <span class="badge badge-green"><span class="dot"></span> ${cook.available ? 'Taking Orders' : 'Full Today'}</span>
        </div>
      </div>
      <div style="text-align:right;">
        ${renderStars(cook.rating, true)}
        <div style="font-size:0.82rem; color:var(--text-muted); margin-top:4px;">${cook.reviews} verified reviews</div>
        <div style="font-size:1.6rem; font-weight:700; color:var(--primary); font-family:'Playfair Display',serif; margin-top:8px;">PKR ${cook.price}<span style="font-size:0.85rem; font-weight:400; color:var(--text-muted)">/meal</span></div>
      </div>
    </div>
    <div style="margin-top:16px; font-size:0.82rem; color:var(--text-muted); font-style:italic; border-left:3px solid var(--primary); padding-left:14px;">"${cook.quote}"</div>
    <p style="margin-top:16px; font-size:0.9rem; color:var(--text-dark); line-height:1.7;">${cook.bio}</p>
    <div style="margin-top:16px;">
      <div class="slot-bar-label"><span>Today's slots</span><span>${cook.slots}% filled</span></div>
      <div class="slot-bar" style="margin-top:6px;"><div class="slot-bar-fill" style="width:${cook.slots}%"></div></div>
    </div>
  </div>
`;

// Weekly Menu
const menus = weekMenus.default;
function renderDayMenu(dayIndex) {
    const items = menus[dayIndex] || menus[0];
    document.getElementById('menu-items-container').innerHTML = items.map(item => `
    <div class="menu-item">
      <div class="menu-item-emoji">${item.emoji}</div>
      <div class="menu-item-info">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
      </div>
      <div class="menu-item-price">PKR ${cook.price}</div>
    </div>`).join('');
}
renderDayMenu(0);
document.querySelectorAll('#week-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#week-tabs button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderDayMenu(parseInt(btn.dataset.day));
    });
});

// Pricing Plans
const plans = [
    { label: "Basic", desc: "1 curry + roti + rice", extra: "", multiplier: 1 },
    { label: "Standard", desc: "2 curries + roti + rice + salad", extra: "+PKR 100", multiplier: 1.4 },
    { label: "Premium", desc: "3 dishes + dessert + drink", extra: "+PKR 200", multiplier: 1.9 },
];

function renderPricing(mode) {
    let mult = 1;
    let unit = '/meal';
    if (mode === 'weekly') { mult = 5; unit = '/week (5 days)'; }
    if (mode === 'monthly') { mult = 22; unit = '/month (22 days)'; }
    document.getElementById('pricing-plans').innerHTML = plans.map((p, i) => `
    <div style="background:var(--secondary); border:${i === 1 ? '2px solid var(--primary)' : '1px solid var(--border)'}; border-radius:12px; padding:16px 20px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; position:relative;">
      ${i === 1 ? '<span style="position:absolute;top:-10px;left:12px;background:var(--primary);color:#fff;font-size:0.7rem;padding:2px 10px;border-radius:50px;font-weight:600;">Popular</span>' : ''}
      <div>
        <div style="font-weight:600; font-size:0.95rem;">${p.label}</div>
        <div style="font-size:0.78rem; color:var(--text-muted);">${p.desc}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:700; color:var(--primary); font-family:'Playfair Display',serif; font-size:1.1rem;">PKR ${Math.round(cook.price * p.multiplier * mult).toLocaleString()}</div>
        <div style="font-size:0.72rem; color:var(--text-muted);">${unit}</div>
      </div>
    </div>`).join('');
}
renderPricing('daily');

document.querySelectorAll('#profile-toggle button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#profile-toggle button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderPricing(btn.dataset.plan);
    });
});

// Reviews
const reviewsData = [
    { name: "Ahmed Raza", role: "Software Engineer", emoji: "👨‍💼", rating: 5, comment: "Absolutely amazing! I've been ordering for 3 months and the quality never drops.", date: "Feb 2026" },
    { name: "Sana Malik", role: "Doctor", emoji: "👩‍⚕️", rating: 5, comment: "Best homemade food delivery I've tried. The meals are always fresh and perfectly spiced.", date: "Feb 2026" },
    { name: "Umar Farooq", role: "Student", emoji: "🧑‍🎓", rating: 4, comment: "Great value for money. Delivery is always on time and the food tastes home-made which is rare.", date: "Jan 2026" },
    { name: "Fatima Sheikh", role: "Teacher", emoji: "👩‍🏫", rating: 5, comment: "I subscribe monthly and it's the best decision I made. My family loves every meal.", date: "Jan 2026" },
];
document.getElementById('reviews-container').innerHTML = reviewsData.map(r => `
  <div style="background:var(--secondary); border:1px solid var(--border); border-radius:12px; padding:24px;">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
      <div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--cta));display:flex;align-items:center;justify-content:center;font-size:1.3rem;">${r.emoji}</div>
      <div>
        <div style="font-weight:600;font-size:0.9rem;">${r.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${r.role} · ${r.date}</div>
      </div>
      <div class="stars" style="margin-left:auto;">${'<i class="fas fa-star"></i>'.repeat(r.rating)}</div>
    </div>
    <p style="font-size:0.88rem;color:var(--text-dark);line-height:1.6;font-style:italic;">"${r.comment}"</p>
  </div>`).join('');

// Overall rating
document.getElementById('overall-rating').innerHTML = `
  <div style="font-size:3rem;font-weight:700;font-family:'Playfair Display',serif;color:var(--primary);">${cook.rating}</div>
  <div>
    ${renderStars(cook.rating, true)}
    <div style="font-size:0.82rem;color:var(--text-muted);">${cook.reviews} reviews</div>
  </div>`;
