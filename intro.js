/* Origin intro: the sun mark draws ray by ray, ORIGIN rises, then the curtain lifts. Once per visit. */
(function () {
  try { if (sessionStorage.getItem('o-intro')) return; sessionStorage.setItem('o-intro', '1'); } catch (e) {}
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var css = '#o-intro{position:fixed;inset:0;z-index:2147483000;background:#141211;display:grid;place-items:center;animation:oiOut .7s cubic-bezier(.77,0,.18,1) 2.3s forwards}' +
    '#o-intro .s{display:flex;flex-direction:column;align-items:center;gap:22px}#o-intro svg{width:min(26vw,120px);height:min(26vw,120px);overflow:visible;animation:oiSpin 2.4s cubic-bezier(.22,1,.36,1) both}' +
    '#o-intro line{stroke-dasharray:1;stroke-dashoffset:1;animation:oiRay .5s cubic-bezier(.22,1,.36,1) forwards;animation-delay:calc(.25s + var(--i)*.045s)}' +
    '#o-intro circle{transform-origin:50px 50px;animation:oiDot 1.3s ease forwards}' +
    '#o-intro .w{display:flex;gap:.22em;font:700 clamp(22px,4vw,34px)/1 "Hanken Grotesk","Helvetica Neue",Arial,sans-serif;letter-spacing:.1em;color:#fff;overflow:hidden;padding-left:.22em}' +
    '#o-intro .w span{display:inline-block;transform:translateY(110%);animation:oiUp .6s cubic-bezier(.22,1,.36,1) forwards;animation-delay:calc(1.1s + var(--i)*.06s)}' +
    '@keyframes oiRay{to{stroke-dashoffset:0}}@keyframes oiSpin{from{transform:rotate(-120deg)}to{transform:none}}@keyframes oiDot{0%{transform:scale(0)}30%{transform:scale(1)}100%{transform:scale(0)}}' +
    '@keyframes oiUp{to{transform:none}}@keyframes oiOut{to{transform:translateY(-100%);visibility:hidden}}';
  var rays = '', N = 16;
  for (var i = 0; i < N; i++) {
    var a = -Math.PI / 2 + i * 2 * Math.PI / N, t = 16 * Math.PI / 180;
    rays += '<line pathLength="1" style="--i:' + i + '" x1="' + (50 + 19 * Math.cos(a)).toFixed(2) + '" y1="' + (50 + 19 * Math.sin(a)).toFixed(2) + '" x2="' + (50 + 46 * Math.cos(a + t)).toFixed(2) + '" y2="' + (50 + 46 * Math.sin(a + t)).toFixed(2) + '"/>';
  }
  var letters = 'ORIGIN'.split('').map(function (c, i) { return '<span style="--i:' + i + '">' + c + '</span>'; }).join('');
  var el = document.createElement('div');
  el.id = 'o-intro'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<style>' + css + '</style><div class="s"><svg viewBox="0 0 100 100"><defs><linearGradient id="oiG" gradientUnits="userSpaceOnUse" x1="35" y1="0" x2="65" y2="100"><stop offset="0" stop-color="#E85A0C"/><stop offset=".45" stop-color="#EE7A11"/><stop offset="1" stop-color="#F5B01A"/></linearGradient></defs><g stroke="url(#oiG)" stroke-width="5.2">' + rays + '</g><circle cx="50" cy="50" r="6" fill="#EE7A11"/></svg><div class="w">' + letters + '</div></div>';
  document.documentElement.appendChild(el);
  setTimeout(function () { el.remove(); }, 3200);
  el.addEventListener('click', function () { el.remove(); });
})();
