const emaCard = document.getElementById('hitokoto-ema');
if (emaCard && new URLSearchParams(location.search).get('lang') === 'ja') {
  for (const content of emaCard.querySelectorAll('[data-ema-language]')) {
    content.hidden = content.dataset.emaLanguage !== 'ja';
  }
  emaCard.querySelector('[hreflang="en"]').removeAttribute('aria-current');
  emaCard.querySelector('[hreflang="ja"]').setAttribute('aria-current', 'true');
}

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });

  for (const section of document.querySelectorAll('[data-reveal]')) {
    if (section.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(section);
    }
  }
}
