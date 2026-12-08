(function () {
  var links = Array.prototype.slice.call(
    document.querySelectorAll('.navbar a[href^="#"]')
  );
  if (!links.length) return;

  var items = links
    .map(function (link) {
      var id = link.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      return target ? { link: link, target: target } : null;
    })
    .filter(Boolean);

  if (!items.length) return;

  var ticking = false;

  function update() {
    ticking = false;
    var visible = items.filter(function (item) {
      return item.link.offsetParent !== null;
    });
    if (!visible.length) return;

    var active = visible[0];
    var atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24;

    if (atBottom) {
      active = visible[visible.length - 1];
    } else {
      for (var i = 0; i < visible.length; i++) {
        if (visible[i].target.getBoundingClientRect().top <= 100) {
          active = visible[i];
        }
      }
    }

    items.forEach(function (item) {
      var isCurrent = item === active;
      item.link.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        item.link.setAttribute('aria-current', 'location');
      } else {
        item.link.removeAttribute('aria-current');
      }
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('hashchange', update);
  update();
})();
