(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  if (stored === 'night') root.classList.add('night');

  function setThemeColor() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', root.classList.contains('night') ? '#000000' : '#ffffff');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'moon-toggle';
    button.setAttribute('aria-label', 'Toggle night mode');
    button.setAttribute('aria-pressed', String(root.classList.contains('night')));
    button.innerHTML =
      '<svg viewBox="0 0 32 32" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="moon-silver" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#ffffff"/>' +
            '<stop offset=".55" stop-color="#dfe3ea"/>' +
            '<stop offset="1" stop-color="#aab1bd"/>' +
          '</linearGradient>' +
          '<mask id="moon-cut">' +
            '<rect width="32" height="32" fill="#fff"/>' +
            '<circle cx="21.5" cy="11" r="10.5" fill="#000"/>' +
          '</mask>' +
        '</defs>' +
        '<circle cx="15" cy="16" r="12" fill="url(#moon-silver)" mask="url(#moon-cut)"/>' +
      '</svg>';
    button.addEventListener('click', function () {
      var night = root.classList.toggle('night');
      button.setAttribute('aria-pressed', String(night));
      setThemeColor();
      try { localStorage.setItem('theme', night ? 'night' : 'day'); } catch (e) {}
    });
    document.body.appendChild(button);
    setThemeColor();
  });
})();
