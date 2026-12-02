// Mobile menu toggle and Fancybox initialization
document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    // Close menu on outside click
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove('open');
      }
    });
  }

  // Fancybox gallery initialization
  if (typeof $ !== 'undefined' && $.fn.fancybox) {
    $('[data-fancybox]').fancybox({
      loop: true,
      buttons: ['slideShow', 'fullScreen', 'thumbs', 'close'],
      thumbs: { autoStart: false }
    });
  }
});
