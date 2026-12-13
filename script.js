document.querySelectorAll('form.demo-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const statusMessage = form.querySelector('.form-status-msg');
    if (statusMessage) {
      statusMessage.textContent = 'Demo only: your details were not sent.';
    }
    form.reset();
  });
});


const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    statsObserver.unobserve(target);

    const targetValue = Number(target.dataset.n);
    const suffix = target.dataset.s || '';
    const totalSteps = 40;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep += 1;
      target.textContent = Math.round((targetValue * currentStep) / totalSteps) + suffix;
      if (currentStep === totalSteps) {
        clearInterval(timer);
      }
    }, 30);
  });
});

document.querySelectorAll('[data-n]').forEach((statElement) => {
  statsObserver.observe(statElement);
});
