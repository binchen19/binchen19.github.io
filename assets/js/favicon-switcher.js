(function () {
  if (typeof window.matchMedia !== 'function') return;

  var darkLink = document.head.querySelector('link[rel="icon"][media*="dark"]');
  var lightLink = document.head.querySelector('link[rel="icon"][media*="light"]');
  if (!darkLink || !lightLink) return;

  var darkHref = darkLink.getAttribute('href');
  var lightHref = lightLink.getAttribute('href');
  var type = darkLink.getAttribute('type') || 'image/png';

  darkLink.remove();
  lightLink.remove();

  var icon = document.createElement('link');
  icon.rel = 'icon';
  icon.type = type;
  document.head.appendChild(icon);

  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function apply(isDark) {
    icon.href = isDark ? darkHref : lightHref;
  }

  apply(mq.matches);
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', function (e) { apply(e.matches); });
  } else if (typeof mq.addListener === 'function') {
    mq.addListener(function (e) { apply(e.matches); });
  }
})();
