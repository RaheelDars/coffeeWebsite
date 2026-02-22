const toggleBtn = document.querySelector('.navbar-toggle');
const navMenu = document.querySelector('.nav-menu');
const closeBtn = document.querySelector('.nav-close');

toggleBtn.addEventListener('click', () => {
  navMenu.classList.add('active'); 
});

closeBtn.addEventListener('click', () => {
  navMenu.classList.remove('active'); 
});




const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    786: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});