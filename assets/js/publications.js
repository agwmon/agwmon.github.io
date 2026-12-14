(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = navigator.connection && navigator.connection.saveData;

  document.querySelectorAll('.publication__preview video').forEach(video => {
    const button = video.closest('.publication__preview').querySelector('button');
    let visible = false;
    let autoPlay = !reducedMotion.matches && !saveData;

    function updateButton() {
      button.setAttribute('aria-label', video.paused ? 'Play preview' : 'Pause preview');
      button.querySelector('i').className = video.paused ? 'fas fa-play' : 'fas fa-pause';
    }

    function updatePlayback() {
      if (visible && autoPlay && !document.hidden) {
        video.play().catch(updateButton);
      } else {
        video.pause();
      }
    }

    video.addEventListener('play', updateButton);
    video.addEventListener('pause', updateButton);
    button.hidden = false;
    button.addEventListener('click', () => {
      autoPlay = video.paused;
      if (autoPlay) video.play().catch(updateButton);
      else video.pause();
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.25;
        updatePlayback();
      }, { threshold: 0.25 });
      observer.observe(video);
      document.addEventListener('visibilitychange', updatePlayback);
      reducedMotion.addEventListener('change', () => {
        autoPlay = !reducedMotion.matches && !saveData;
        updatePlayback();
      });
    }
  });
})();
