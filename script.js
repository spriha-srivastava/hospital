// Demo forms: nothing is sent or stored
document.querySelectorAll('form.demo').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  f.querySelector('.msg').textContent = 'Demo only: your details were not sent.';
  f.reset();
}));

// Doctor slider arrows
const docs = document.getElementById('docs');
document.querySelectorAll('[data-move]').forEach(b => b.addEventListener('click', () =>
  docs.scrollBy({ left: b.dataset.move * docs.firstElementChild.offsetWidth, behavior: 'smooth' })));

// Count-up statistics
const io = new IntersectionObserver(list => list.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  io.unobserve(target);
  let i = 0;
  const t = setInterval(() => {
    target.textContent = Math.round(target.dataset.n * ++i / 40) + target.dataset.s;
    if (i === 40) clearInterval(t);
  }, 30);
}));
document.querySelectorAll('[data-n]').forEach(el => io.observe(el));
