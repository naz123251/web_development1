document.addEventListener('DOMContentLoaded', () => {
  const greetText = document.getElementById('greeting');
  if (greetText) {
    const hour = new Date().getHours();
    let message = 'Hello there!';
    if (hour < 12) message = 'Good morning!';
    else if (hour < 18) message = 'Good afternoon!';
    else message = 'Good evening!';
    greetText.textContent = message;
  }

  const colorButton = document.getElementById('color-btn');
  if (colorButton) {
    colorButton.addEventListener('click', () => {
      colorButton.style.backgroundColor = colorButton.dataset.color || '#39d98a';
      colorButton.style.color = '#07111f';
    });
  }

  const addButton = document.getElementById('add-btn');
  const resultArea = document.getElementById('sum-result');
  if (addButton && resultArea) {
    addButton.addEventListener('click', () => {
      const first = Number(document.getElementById('num1').value) || 0;
      const second = Number(document.getElementById('num2').value) || 0;
      resultArea.textContent = `Result: ${first + second}`;
    });
  }

  const toggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
  }

  const thumbnails = document.querySelectorAll('.gallery img');
  const featured = document.getElementById('featured-image');
  if (thumbnails.length && featured) {
    thumbnails.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        thumbnails.forEach((item) => item.classList.remove('active'));
        thumb.classList.add('active');
        featured.src = thumb.src;
        featured.alt = thumb.alt;
      });
    });
  }

  const slideshow = document.getElementById('slideshow-image');
  const slides = ['https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=900&q=80'];
  let slideIndex = 0;
  if (slideshow) {
    setInterval(() => {
      slideIndex = (slideIndex + 1) % slides.length;
      slideshow.src = slides[slideIndex];
    }, 3000);
  }
});
