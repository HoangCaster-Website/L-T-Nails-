const galleryItems = document.querySelectorAll('#galerie .gallery-item');

if (galleryItems.length && 'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      const item = entry.target;
      observer.unobserve(item);
      const reveal = () => item.classList.replace('is-pending', 'is-revealed');
      item.querySelector('img').decode().then(reveal, reveal);
    }
  }, { threshold: .18 });

  for (const item of galleryItems) {
    item.classList.add('is-pending');
    observer.observe(item);
  }
}
