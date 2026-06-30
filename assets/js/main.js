const swatchBtns = document.querySelectorAll('.swatch-btn');
const switchBtns = document.querySelectorAll('.switch-btn');
const kbd = document.getElementById('kbd');
const colorVal = document.getElementById('colorVal');
const switchVal = document.getElementById('switchVal');
const qtyEl = document.getElementById('qty');
const priceEl = document.getElementById('price');
const addBtn = document.getElementById('addBtn');
const wishBtn = document.getElementById('wishBtn');

const basePrice = 4290000;
let qty = 1;

function formatPrice(value) {
  return new Intl.NumberFormat('fa-IR', {
    maximumFractionDigits: 0,
  }).format(value);
}

function updatePrice() {
  const total = basePrice * qty;
  priceEl.textContent = `${formatPrice(total)} تومان`;
}

swatchBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    swatchBtns.forEach((item) => item.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    kbd.style.setProperty('--keycap', btn.dataset.keycap);
    colorVal.textContent = btn.dataset.name;
  });
});

switchBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    switchBtns.forEach((item) => item.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    switchVal.textContent = btn.dataset.switch;
  });
});

document.getElementById('plus').addEventListener('click', () => {
  qty = Math.min(qty + 1, 12);
  qtyEl.textContent = qty;
  updatePrice();
});

document.getElementById('minus').addEventListener('click', () => {
  qty = Math.max(qty - 1, 1);
  qtyEl.textContent = qty;
  updatePrice();
});

addBtn.addEventListener('click', () => {
  const originalText = addBtn.textContent;
  addBtn.textContent = 'به سبد اضافه شد ✓';
  addBtn.classList.add('added');

  setTimeout(() => {
    addBtn.textContent = originalText;
    addBtn.classList.remove('added');
  }, 1600);
});

wishBtn.addEventListener('click', () => {
  const active = wishBtn.getAttribute('aria-pressed') === 'true';
  wishBtn.setAttribute('aria-pressed', String(!active));
  wishBtn.classList.toggle('active');
  wishBtn.textContent = active ? '♡' : '♥';
});

updatePrice();
