(() => {
  const videos = [...document.querySelectorAll('.publications video.teaser')];
  if (!videos.length || !('IntersectionObserver' in window)) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  let scrollTimer;

  function updatePlayback() {
    if (document.hidden || reducedMotion.matches || scrollTimer) return;

    // Prefer the paper under the pointer or keyboard focus, then the center.
    const ranked = [...visible].map(video => {
      const card = video.closest('.pub-card');
      const active = card.matches(':hover, :focus-within');
      const box = video.getBoundingClientRect();
      const distance = Math.abs(box.top + box.height / 2 - window.innerHeight / 2);
      return { video, priority: active ? -1 : distance };
    }).sort((a, b) => a.priority - b.priority);
    const playing = ranked.slice(0, 2).map(item => item.video);
    for (const video of visible) {
      if (!playing.includes(video) && !video.paused) video.pause();
    }
    for (const video of playing) {
      // The poster and full-size link still work when autoplay is blocked.
      if (video.paused) video.play().catch(() => {});
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const { target: video, intersectionRatio } of entries) {
      if (intersectionRatio >= 0.25) {
        visible.add(video);
      } else {
        visible.delete(video);
        if (!video.paused) video.pause();
      }
    }
    updatePlayback();
  }, { threshold: 0.25 });

  function reset() {
    observer.disconnect();
    visible.clear();
    for (const video of videos) {
      if (!video.paused) video.pause();
      if (reducedMotion.matches && video.readyState) video.load();
      if (!reducedMotion.matches && !document.hidden) observer.observe(video);
    }
  }

  // Don't start a new decode for every card that flashes by during a swipe.
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      scrollTimer = undefined;
      updatePlayback();
    }, 120);
  }, { passive: true });
  for (const video of videos) {
    const card = video.closest('.pub-card');
    card.addEventListener('pointerenter', updatePlayback);
    card.addEventListener('focusin', updatePlayback);
  }
  reducedMotion.addEventListener('change', reset);
  document.addEventListener('visibilitychange', reset);
  reset();
})();
