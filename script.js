/* ---------- Год в футере ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Хедер при скролле ---------- */
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Мобильное меню ---------- */
const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  header.classList.toggle('nav-open');
  burger.classList.toggle('active');
});
document.querySelectorAll('#nav a').forEach(link => {
  link.addEventListener('click', () => {
    header.classList.remove('nav-open');
    burger.classList.remove('active');
  });
});

/* ---------- Корзина ---------- */
let cartCountValue = 0;
const cartCountEl = document.getElementById('cartCount');
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

document.querySelectorAll('[data-add]').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCountValue++;
    cartCountEl.textContent = cartCountValue;
    cartCountEl.classList.add('pop');
    setTimeout(() => cartCountEl.classList.remove('pop'), 260);
    showToast('✅ ' + btn.dataset.add + ' — в заказе');
  });
});

document.getElementById('cartBtn').addEventListener('click', () => {
  if (cartCountValue === 0) {
    showToast('🛒 Заказ пуст — выберите шаурму в меню');
  } else {
    showToast('🛒 В заказе: ' + cartCountValue + ' поз. — звоните нам!');
  }
});

/* ---------- Появление блоков при скролле ---------- */
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 90 + 'ms';
    observer.observe(el);
  });
} else {
  revealItems.forEach(el => el.classList.add('visible'));
}
