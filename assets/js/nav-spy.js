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
  var lockUntil = 0;

  function setActive(active) {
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

  function update() {
    ticking = false;
    if (Date.now() < lockUntil) return;

    var active = items[0];
    var atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24;

    if (atBottom) {
      active = items[items.length - 1];
    } else {
      var threshold = Math.min(240, window.innerHeight * 0.3);
      for (var i = 0; i < items.length; i++) {
        if (items[i].target.getBoundingClientRect().top <= threshold) {
          active = items[i];
        }
      }
    }

    setActive(active);
  }

  items.forEach(function (item) {
    item.link.addEventListener('click', function () {
      lockUntil = Date.now() + 700;
      setActive(item);
    });
  });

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
