const mq = matchMedia('(min-width:1180px)');
const left = () => { const h = document.querySelector('.md-header'), r = h && h.querySelector('.right-menu'); if (!mq.matches || !r || h.querySelector('.left-menu')) return; const l = document.createElement(r.tagName); l.className = r.className.replace(/right/g, 'left'); r.parentElement.prepend(l); dispatchEvent(new Event('resize')); };
mq.addEventListener('change', () => [60, 500, 1500].forEach((t) => setTimeout(left, t))); left();
