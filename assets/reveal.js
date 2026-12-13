if ('IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      const item = entry.target;
      observer.unobserve(item);
      const reveal = () => item.classList.replace('reveal-pending', 'reveal-visible');
      const image = item.dataset.reveal === 'photo' ? item.querySelector('img') : null;

      if (typeof image?.decode === 'function') {
        image.decode().then(reveal, reveal);
      } else {
        reveal();
      }
    }
  }, { threshold: .08 });

  const viewportHeight = document.documentElement.clientHeight;
  const items = Array.from(document.querySelectorAll('[data-reveal]'))
    .filter(item => item.getBoundingClientRect().top >= viewportHeight);

  for (const item of items) {
    item.classList.add('reveal-pending');
    observer.observe(item);
  }
}
