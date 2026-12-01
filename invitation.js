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

function playOpeningMusic() {
  const targetVolume = music.volume;
  music.volume = .1;
  music.play().then(() => {
    const startedAt = performance.now();
    function fadeIn(now) {
      const progress = Math.min((now - startedAt) / 1100, 1);
      music.volume = .1 + (targetVolume - .1) * progress;
      if (progress < 1 && !music.paused) {
        requestAnimationFrame(fadeIn);
      } else {
        music.volume = targetVolume;
      }
    }
    requestAnimationFrame(fadeIn);
  }).catch(() => { music.volume = targetVolume; });
}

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
    playOpeningMusic();
    if (motion.matches) {
      opening.close();
      return;
    }

    opening.classList.add('is-opening');
    openButton.setAttribute('aria-disabled', 'true');
    revealTimer = window.setTimeout(() => opening.close(), 1930);
  });
}
