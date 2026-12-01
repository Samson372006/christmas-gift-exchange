const opening = document.querySelector('#envelope-opening');
const openButton = document.querySelector('#open-envelope');
const music = document.querySelector('#christmas-song');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const snowfall = document.querySelector('.snowfall');
const snowToggle = document.querySelector('#snow-toggle');

function syncSnowControl() {
  snowToggle.hidden = motion.matches;
}

syncSnowControl();
motion.addEventListener('change', syncSnowControl);
snowToggle.addEventListener('click', () => {
  const paused = snowfall.classList.toggle('is-paused');
  snowToggle.textContent = paused ? '继续飘雪' : '暂停飘雪';
});

if (typeof opening.showModal === 'function' && !location.hash) {
  let revealTimer;
  opening.prepend(snowfall);
  opening.showModal();
  opening.addEventListener('close', () => {
    window.clearTimeout(revealTimer);
    document.body.prepend(snowfall);
    document.querySelector('#title').focus({ preventScroll: true });
  });

  openButton.addEventListener('click', () => {
    if (opening.classList.contains('is-opening')) return;
    music.play().catch(() => {});
    if (motion.matches) {
      opening.close();
      return;
    }

    opening.classList.add('is-opening');
    openButton.setAttribute('aria-disabled', 'true');
    revealTimer = window.setTimeout(() => opening.close(), 1500);
  });
}
