/* ===== DastarKhwan — Browse Cooks JS ===== */

const cooksData = [
    { id: 1, name: "Ammi Rashida", city: "Lahore", cuisine: "Punjabi", specialty: "Punjabi Home Cooking", rating: 4.9, reviews: 342, price: 280, emoji: "👩‍🍳", available: true, slots: 85, quote: "My daal makhani will remind you of your mother's kitchen", badges: ["verified", "top-rated"], delivery: "11am–1pm" },
    { id: 2, name: "Nadia's Kitchen", city: "Karachi", cuisine: "Sindhi", specialty: "Sindhi & Coastal Cuisine", rating: 4.8, reviews: 287, price: 320, emoji: "🧕", available: true, slots: 60, quote: "Authentic Sindhi biryani and sai bhaji, made fresh every morning", badges: ["verified"], delivery: "12pm–2pm" },
    { id: 3, name: "Zubeda Aapa", city: "Islamabad", cuisine: "Diet", specialty: "Diet & Healthy Meals", rating: 4.7, reviews: 198, price: 420, emoji: "🌿", available: true, slots: 40, quote: "Nutritionist-approved tiffins for your health goals", badges: ["verified", "diet"], delivery: "10am–12pm" },
    { id: 4, name: "Farrukh Home Bites", city: "Rawalpindi", cuisine: "Peshawari", specialty: "Peshawari & Frontier Food", rating: 4.9, reviews: 415, price: 350, emoji: "🥩", available: false, slots: 100, quote: "Chapli kebab and karahi the way it's made in KPK", badges: ["verified", "top-rated"], delivery: "1pm–3pm" },
    { id: 5, name: "Mehri's Dastarkhan", city: "Multan", cuisine: "Saraiki", specialty: "Saraiki Cuisine", rating: 4.8, reviews: 223, price: 260, emoji: "🍲", available: true, slots: 50, quote: "Multani sohan halwa and desi ghost cooked on wood fire", badges: ["verified"], delivery: "12pm–2pm" },
    { id: 6, name: "Samina Baji's Box", city: "Faisalabad", cuisine: "Punjabi", specialty: "Budget Office Tiffins", rating: 4.6, reviews: 534, price: 220, emoji: "📦", available: true, slots: 30, quote: "Filling, affordable, and always on time", badges: ["verified", "budget"], delivery: "11am–1pm" },
    { id: 7, name: "Ghar Wali Biryani", city: "Karachi", cuisine: "Biryani", specialty: "Biryani & Rice Dishes", rating: 5.0, reviews: 698, price: 300, emoji: "🍛", available: true, slots: 90, quote: "No restaurant biryani compares — this is the real thing", badges: ["verified", "top-rated"], delivery: "12pm–2pm" },
    { id: 8, name: "Tastes of Quetta", city: "Quetta", cuisine: "Balochi", specialty: "Balochi BBQ & Sajji", rating: 4.7, reviews: 167, price: 480, emoji: "🔥", available: true, slots: 70, quote: "Traditional Balochi sajji and dampukht delivered to your door", badges: ["verified"], delivery: "6pm–8pm" },
    { id: 9, name: "Mrs. Iqbal's Tiffin", city: "Lahore", cuisine: "Kids", specialty: "School & Kids Meals", rating: 4.8, reviews: 312, price: 200, emoji: "🎒", available: true, slots: 45, quote: "Healthy, fun lunch boxes that kids actually finish", badges: ["verified", "kids"], delivery: "7am–9am" },
    { id: 10, name: "Hina's Healthy Bites", city: "Islamabad", cuisine: "Keto", specialty: "Keto & Low-Carb Desi Food", rating: 4.9, reviews: 241, price: 500, emoji: "💚", available: false, slots: 95, quote: "Desi flavors without the guilt — keto-friendly Pakistani meals", badges: ["verified", "keto"], delivery: "10am–12pm" }
];

const gradients = [
    'linear-gradient(135deg,#E8610A,#F4A825)',
    'linear-gradient(135deg,#2D6A4F,#3D8A67)',
    'linear-gradient(135deg,#7B3F00,#E8610A)',
    'linear-gradient(135deg,#1a3a2a,#2D6A4F)',
    'linear-gradient(135deg,#8B4513,#F4A825)',
    'linear-gradient(135deg,#2C1A0E,#7B3F00)',
];

function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    let html = '';
    for (let i = 0; i < full; i++) html += '<i class="fas fa-star"></i>';
    if (half) html += '<i class="fas fa-star-half-alt"></i>';
    return `<div class="stars">${html}<span>${rating}</span></div>`;
}

function renderCard(cook) {
    const g = gradients[cook.id % gradients.length];
    return `
    <div class="cook-card">
      <div class="cook-card-img">
        <div style="background:${g};display:flex;align-items:center;justify-content:center;font-size:4rem;height:220px;color:rgba(255,255,255,0.9);">${cook.emoji}</div>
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
        <div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;">
          <div class="cook-card-price">PKR ${cook.price}<span>/meal</span></div>
          <span style="font-size:0.75rem;color:var(--text-muted);">🕐 ${cook.delivery}</span>
        </div>
        <p style="font-size:0.8rem;color:var(--text-muted);margin-top:10px;font-style:italic;">"${cook.quote}"</p>
        <div class="slot-bar-wrap" style="margin-top:12px;">
          <div class="slot-bar-label"><span>Slots filled</span><span>${cook.slots}%</span></div>
          <div class="slot-bar"><div class="slot-bar-fill" style="width:${cook.slots}%"></div></div>
        </div>
      </div>
      <div class="cook-card-footer">
        <a href="cook-profile.html?id=${cook.id}" class="btn btn-outline-accent btn-sm">View Menu</a>
        <a href="cook-profile.html?id=${cook.id}" class="btn btn-primary btn-sm">Subscribe</a>
      </div>
    </div>`;
}

function showSkeleton() {
    const grid = document.getElementById('cooks-grid');
    grid.innerHTML = Array(6).fill(0).map(() => `
    <div class="cook-card">
      <div class="skeleton" style="height:220px;border-radius:0;"></div>
      <div class="cook-card-body">
        <div class="skeleton" style="height:20px;width:60%;margin-bottom:8px;"></div>
        <div class="skeleton" style="height:14px;width:40%;margin-bottom:12px;"></div>
        <div class="skeleton" style="height:14px;width:80%;margin-bottom:8px;"></div>
        <div class="skeleton" style="height:12px;width:50%;"></div>
      </div>
    </div>`).join('');
}

function renderGrid(data) {
    const grid = document.getElementById('cooks-grid');
    const empty = document.getElementById('empty-state');
    const count = document.getElementById('results-count');
    if (!data.length) {
        grid.innerHTML = '';
        empty.style.display = 'block';
    } else {
        empty.style.display = 'none';
        grid.innerHTML = data.map(c => renderCard(c)).join('');
    }
    count.textContent = `Showing ${data.length} cook${data.length !== 1 ? 's' : ''}`;
}

function getFiltered() {
    const search = document.getElementById('search-input').value.toLowerCase();
    const city = document.getElementById('filter-city').value;
    const cuisine = document.getElementById('filter-cuisine').value;
    const price = document.getElementById('filter-price').value;
    const rating = document.getElementById('filter-rating').value;
    const diet = document.getElementById('filter-diet').value;
    const sort = document.getElementById('sort-by').value;

    let data = cooksData.filter(c => {
        if (search && !c.name.toLowerCase().includes(search) && !c.city.toLowerCase().includes(search) && !c.specialty.toLowerCase().includes(search)) return false;
        if (city && c.city !== city) return false;
        if (cuisine && c.cuisine !== cuisine) return false;
        if (price && c.price > parseInt(price)) return false;
        if (rating && c.rating < parseFloat(rating)) return false;
        if (diet && !c.badges.includes(diet)) return false;
        return true;
    });
    if (sort === 'rating') data.sort((a, b) => b.rating - a.rating);
    else if (sort === 'price-asc') data.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') data.sort((a, b) => b.price - a.price);
    return data;
}

function applyFilters() {
    showSkeleton();
    setTimeout(() => renderGrid(getFiltered()), 500);
}

document.getElementById('filter-btn').addEventListener('click', applyFilters);
document.getElementById('search-input').addEventListener('input', () => { clearTimeout(window._searchT); window._searchT = setTimeout(applyFilters, 400); });
document.getElementById('sort-by').addEventListener('change', applyFilters);
document.getElementById('clear-filters').addEventListener('click', () => {
    ['filter-city', 'filter-cuisine', 'filter-price', 'filter-rating', 'filter-diet'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('search-input').value = '';
    applyFilters();
});

// Initial render
renderGrid(cooksData);
