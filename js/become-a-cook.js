/* ===== DastarKhwan — Become a Cook JS ===== */

// Earnings Calculator
const tiffinsRange = document.getElementById('tiffins-range');
const priceRange = document.getElementById('price-range');
const daysRange = document.getElementById('days-range');
const tiffinsVal = document.getElementById('tiffins-val');
const priceVal = document.getElementById('price-val');
const daysVal = document.getElementById('days-val');
const earnResult = document.getElementById('earn-result');
const dailyResult = document.getElementById('daily-result');

function updateCalc() {
    const t = parseInt(tiffinsRange.value);
    const p = parseInt(priceRange.value);
    const d = parseInt(daysRange.value);
    tiffinsVal.textContent = t;
    priceVal.textContent = p;
    daysVal.textContent = d;
    const daily = t * p;
    const monthly = daily * d;
    earnResult.textContent = 'PKR ' + monthly.toLocaleString();
    dailyResult.textContent = `= PKR ${daily.toLocaleString()}/day`;
}

[tiffinsRange, priceRange, daysRange].forEach(el => el?.addEventListener('input', updateCalc));
updateCalc();

// Upload area
document.getElementById('upload-area')?.addEventListener('click', () => {
    document.getElementById('kitchen-photo').click();
});
document.getElementById('kitchen-photo')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const area = document.getElementById('upload-area');
        area.innerHTML = `<div class="upload-icon">✅</div><p><strong>${file.name}</strong></p><p style="font-size:0.78rem;color:var(--accent);">File ready to upload</p>`;
    }
});

// Drag & Drop
const upload = document.getElementById('upload-area');
if (upload) {
    upload.addEventListener('dragover', (e) => { e.preventDefault(); upload.style.borderColor = 'var(--primary)'; upload.style.background = 'rgba(232,97,10,0.05)'; });
    upload.addEventListener('dragleave', () => { upload.style.borderColor = ''; upload.style.background = ''; });
    upload.addEventListener('drop', (e) => {
        e.preventDefault();
        upload.style.borderColor = '';
        const file = e.dataTransfer.files[0];
        if (file) upload.innerHTML = `<div class="upload-icon">✅</div><p><strong>${file.name}</strong> ready to upload</p>`;
    });
}

// Registration form
document.getElementById('cook-reg-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('reg-submit');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    btn.disabled = true;
    setTimeout(() => {
        btn.innerHTML = '✅ Application Submitted!';
        btn.style.background = 'var(--accent)';
        const form = document.getElementById('cook-reg-form');
        form.insertAdjacentHTML('afterbegin', `
      <div style="background:rgba(45,106,79,0.1);border:1px solid var(--accent);border-radius:12px;padding:20px;margin-bottom:24px;text-align:center;">
        <div style="font-size:2rem;margin-bottom:8px;">🎉</div>
        <h3 style="color:var(--accent);margin-bottom:8px;">Application Received!</h3>
        <p style="font-size:0.9rem;color:var(--text-muted);">Our team will call you within 24 hours to schedule a kitchen verification visit. Welcome to the DastarKhwan family!</p>
      </div>`);
    }, 2000);
});
