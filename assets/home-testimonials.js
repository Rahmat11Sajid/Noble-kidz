(function () {
  function mount() {
    if (typeof Splide === 'undefined') return;

    document.querySelectorAll('.home-testimonials__splide').forEach(function (el) {
      if (el.dataset.splideMounted === 'true') return;
      el.dataset.splideMounted = 'true';

      var autoplay = el.getAttribute('data-autoplay') === 'true';
      var interval = parseInt(el.getAttribute('data-interval') || '5000', 10);

      new Splide(el, {
        type: 'loop',
        perPage: 2,
        perMove: 1,
        gap: '2.4rem',
        pagination: true,
        arrows: true,
        drag: true,
        keyboard: 'global',
        autoplay: autoplay,
        interval: interval,
        breakpoints: {
          989: {
            perPage: 1,
            gap: '1.6rem'
          }
        }
      }).mount();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  document.addEventListener('shopify:section:load', function (ev) {
    if (ev.target && ev.target.querySelector && ev.target.querySelector('.home-testimonials__splide')) {
      mount();
    }
  });
})();
