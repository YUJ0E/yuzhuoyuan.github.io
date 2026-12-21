(() => {
  const videos = document.querySelectorAll('.publications video.teaser');
  if (!videos.length || !('IntersectionObserver' in window)) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(entries => {
    for (const { target: video, isIntersecting } of entries) {
      if (isIntersecting && !reducedMotion.matches && !document.hidden) {
        // The poster and full-size link remain available if autoplay is blocked.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  });

  function updatePlayback() {
    observer.disconnect();
    for (const video of videos) {
      video.pause();
      if (reducedMotion.matches) {
        if (video.readyState) video.load();
      } else if (!document.hidden) {
        observer.observe(video);
      }
    }
  }

  reducedMotion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  updatePlayback();
})();
