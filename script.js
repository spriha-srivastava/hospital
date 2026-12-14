// Demo forms: prevent page reload and show a local confirmation message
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

// Mobile & tablet doctor slider
const doctorTrack = document.querySelector('.doctor-track');
const doctorPrevBtn = document.querySelector('.doctor-prev');
const doctorNextBtn = document.querySelector('.doctor-next');

if (doctorTrack && doctorPrevBtn && doctorNextBtn) {
  let currentSlide = 0;
  const totalSlides = doctorTrack.children.length;

  function updateDoctorSlider() {
    if (window.innerWidth < 992) {
      doctorTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    } else {
      doctorTrack.style.transform = 'translateX(0)';
    }
  }

  doctorNextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateDoctorSlider();
  });

  doctorPrevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateDoctorSlider();
  });

  window.addEventListener('resize', updateDoctorSlider);
}
