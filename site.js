const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// Home: the video plays by itself, unless the visitor asked for less motion
// Home: the menu gets its paper background once you scroll past the video
const hero = document.querySelector('.hero');
if (hero) new IntersectionObserver(([e]) => document.querySelector('header').classList.toggle('solid', !e.isIntersecting), { rootMargin: '-80px 0px 0px' }).observe(hero);

const home = document.querySelector('.hero video');
if (home && !calm) home.play().catch(() => {});

// Hackathon films start when you press the button, then you get the normal controls
document.querySelectorAll('.film').forEach(f => {
  const video = f.querySelector('video'), button = f.querySelector('button');
  video.controls = false;
  button.hidden = false;
  button.addEventListener('click', () => {
    button.hidden = true;
    video.controls = true;
    video.play().catch(() => {});
    video.focus();
  });
});

// Built: the line crosses out the cancelled exam once, when you get there
const til = document.querySelector('.cut')?.closest('article');
if (til && !calm && 'IntersectionObserver' in window) {
  til.classList.add('wait');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { til.classList.add('seen'); o.disconnect(); } }, { threshold: 1 }).observe(til.querySelector('.cut'));
}

// Open source: copy the install line
document.querySelectorAll('[data-copy]').forEach(b => {
  if (!navigator.clipboard) return;
  b.hidden = false;
  b.addEventListener('click', () => navigator.clipboard.writeText(b.dataset.copy).then(() => {
    b.textContent = 'Copied';
    setTimeout(() => { b.textContent = 'Copy'; }, 1600);
  }));
});

// Home: underline the part you are reading in the menu
if (hero) {
  const nav = document.querySelector('header nav');
  const links = [...nav.querySelectorAll('a')];
  const parts = links.map(a => document.getElementById(a.hash.slice(1)));
  let now, queued;
  const mark = () => {
    queued = false;
    const line = innerHeight * .4;
    const at = parts.reduce((found, p, i) => p && p.getBoundingClientRect().top <= line ? i : found, -1);
    if (at === now) return;
    now = at;
    links.forEach((a, i) => i === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    // on a phone the menu can be wider than the screen
    if (at >= 0) nav.scrollLeft = links[at].offsetLeft - nav.offsetLeft - (nav.clientWidth - links[at].offsetWidth) / 2;
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  addEventListener('resize', () => { now = undefined; mark(); });
  mark();
}
