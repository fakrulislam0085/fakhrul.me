// One step of my life per scroll step. Same timing as the old site. Without motion it stays a plain list.
gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (min-height: 600px)', () => {
  const story = document.querySelector('.story');
  const beats = gsap.utils.toArray('.beat'), years = gsap.utils.toArray('.rail button'), bar = document.querySelector('.rail i');
  story.classList.add('pinned');
  const show = progress => {
    const at = progress * tl.duration(), now = Math.min(beats.length - 1, Math.floor(at + .2));
    years.forEach((y, k) => k === now ? y.setAttribute('aria-current', 'step') : y.removeAttribute('aria-current'));
    bar.style.setProperty('--p', Math.min(1, at / (beats.length - 1)));
  };
  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
    scrollTrigger: { trigger: story, start: 'top top', end: 'bottom bottom', scrub: .6 },
    onUpdate: () => show(tl.progress()),
  });
  beats.forEach((beat, i) => {
    if (!i) return;
    const before = beats[i - 1];
    tl.to(before.querySelectorAll('.words > *'), { yPercent: -25, autoAlpha: 0, stagger: .03, duration: .28 }, i - .5)
      .to(before.querySelector('.media'), { autoAlpha: 0, scale: .97, duration: .28 }, i - .5)
      .set(before, { autoAlpha: 0 }, i - .2)
      .set(beat, { autoAlpha: 1 }, i - .2)
      .from(beat.querySelectorAll('.words > *'), { yPercent: 35, autoAlpha: 0, stagger: .05, duration: .36 }, i - .2)
      .from(beat.querySelector('.media'), { clipPath: 'inset(100% 0% 0% 0%)', duration: .46, ease: 'power3.out' }, i - .2);
  });
  tl.to({}, { duration: .45 }); // stay on the last step for a moment
  show(0);
  // The years are buttons: jump straight to one
  const jump = years.map((y, i) => () => {
    const t = tl.scrollTrigger, at = Math.min(i + (i ? .3 : 0), tl.duration());
    scrollTo({ top: t.start + (t.end - t.start) * at / tl.duration(), behavior: 'smooth' });
  });
  years.forEach((y, i) => y.addEventListener('click', jump[i]));
  return () => {
    years.forEach((y, i) => y.removeEventListener('click', jump[i]));
    story.classList.remove('pinned');
  };
});
// The story gets taller when it loads, so a link to a section below it has to be followed again
if (location.hash) addEventListener('load', () => document.querySelector(location.hash)?.scrollIntoView());
