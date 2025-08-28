const container = document.querySelector('.container');

container.addEventListener('scroll', () => {
const scrollY = container.scrollTop;

const maxTranslateX = 500;
const maxTranslateY = 1000;
const maxScrollForFade = 100;

const image = document.querySelector('.Title img');
const section01 = document.getElementById('section01');
const section02 = document.getElementById('section02');
const navbar = document.querySelector('.navbar');
const slogan = document.getElementById('slogan');
const revealTexts = document.querySelectorAll('.revealText');

const translateX = Math.min(scrollY * 2, maxTranslateX);
const translateY = Math.min(scrollY * 1, maxTranslateY);

if (image) image.style.transform = `translateX(-${translateX}px) translateY(${translateY}px)`;
if (section01) section01.style.transform = `translateX(${translateX * 0.8}px) translateY(${translateY * 0.9}px)`;
if (section02) section02.style.transform = `translateX(${translateX * 0.3}px) translateY(${translateY * 0.9}px)`;
if (navbar) navbar.style.transform = `translateY(${translateY}px)`;

if (slogan) {
  let opacity = 1 - scrollY / maxScrollForFade;
  opacity = opacity < 0 ? 0 : opacity;
  slogan.style.opacity = opacity;
}

if (revealTexts) {
  if (scrollY > 300) {
    revealTexts.forEach(p => {
      p.style.display = 'block';
      p.style.opacity = '1';
    });
  } else {
    revealTexts.forEach(p => {
      p.style.display = 'none';
      p.style.opacity = '0';
    });
  }
}
});
