/*
 * Tema festivo de hardcoregames.co (Halloween / Navidad).
 *
 * UNA sola fuente para todo el sitio: frontend-v2 la carga desde
 * /festive-theme.js y las landings del repo hardcoregames-front llevan una
 * copia identica (fc27, psplus, gamepassultimate, grandtheftautovi, fisicos,
 * politica-tratamiento-datos, rewards). Si cambias este archivo, copialo a
 * todos esos lugares (ver scripts/sync-festive-theme.sh en hardcoregames-front).
 *
 * El switch vive en el admin de Django: Variables de sistema -> tema_festivo.
 * Este script consulta GET /products/festiveTheme y, si hay tema, inyecta CSS
 * (variables de marca + decoracion) y elementos decorativos. Sin tema: no hace
 * nada. Si la API falla: no hace nada (el sitio sigue normal).
 */
(function () {
  'use strict';
  if (window.__hcFestive) return;
  window.__hcFestive = true;

  var API = 'https://admin.hardcoregames.co/products/festiveTheme';
  var CACHE_KEY = 'hc_festive_theme';
  var root = document.documentElement;

  // Paletas. "tri" = formato triplete de frontend-v2 (hsl(var(--x))),
  // "full" = formato hsl() completo que usan las landings viejas.
  var server = typeof window.__hcFestiveTheme === 'string' ? window.__hcFestiveTheme : null;

  var THEMES = {
    halloween: {
      vars: {
        background: '20 45% 6%',
        card: '22 40% 10%',
        'card-2': '22 40% 12%',
        popover: '22 40% 10%',
        primary: '28 100% 50%',
        'primary-foreground': '0 0% 8%',
        secondary: '270 40% 16%',
        muted: '25 25% 18%',
        'muted-foreground': '30 15% 70%',
        accent: '95 70% 50%',
        'accent-foreground': '0 0% 8%',
        border: '25 40% 22%',
        input: '25 35% 16%',
        ring: '28 100% 50%',
        cta: '28 100% 52%',
        'cta-foreground': '20 45% 6%'
      },
      gradient: 'linear-gradient(135deg,#2a0845 0%,#7a2e00 55%,#ff7a00 120%)',
      banner: '', // sin cinta superior: empujaba la pagina al cargar (CLS)
      emojis: ['🦇', '🎃', '👻', '🕷️', '🦇', '💀'],
      accent: '#ff7a00',
      glow: 'rgba(255,122,0,.45)'
    },
    gta6: {
      vars: {
        background: '285 55% 20%',
        card: '285 55% 15%',
        'card-2': '285 55% 18%',
        popover: '290 48% 25%',
        primary: '330 95% 62%',
        'primary-foreground': '0 0% 100%',
        secondary: '285 45% 28%',
        muted: '290 35% 32%',
        'muted-foreground': '300 30% 93%',
        accent: '183 90% 60%',
        'accent-foreground': '285 55% 14%',
        border: '315 45% 40%',
        input: '288 42% 24%',
        ring: '330 95% 62%',
        cta: '36 100% 60%',
        'cta-foreground': '285 55% 14%'
      },
      gradient: 'radial-gradient(70% 45% at 100% 0%,#4f94c2 0%,rgba(79,148,194,0) 100%),linear-gradient(180deg,#5a4aa8 0%,#9a6bb0 32%,#e07fa0 62%,#f28f7c 100%)',
      banner: '', // sin banner superior en GTA VI (ahora hay cuenta regresiva)
      emojis: [],
      bgImage: '/gta6-bg.webp',
      accent: '#ff2e93',
      glow: 'rgba(255,46,147,.55)'
    },
    navidad: {
      vars: {
        background: '150 55% 7%',
        card: '150 40% 11%',
        'card-2': '150 40% 13%',
        popover: '150 40% 11%',
        primary: '0 78% 50%',
        'primary-foreground': '0 0% 100%',
        secondary: '0 45% 16%',
        muted: '150 25% 19%',
        'muted-foreground': '150 10% 74%',
        accent: '48 95% 60%',
        'accent-foreground': '0 0% 8%',
        border: '150 30% 24%',
        input: '150 30% 16%',
        ring: '0 78% 50%',
        cta: '48 95% 60%',
        'cta-foreground': '150 55% 7%'
      },
      gradient: 'linear-gradient(160deg,#0d5c36 0%,#0a3d25 45%,#a50f26 130%)',
      banner: '', // sin cinta superior: empujaba la pagina al cargar (CLS)
      emojis: ['🎄', '🎁', '⭐', '🔔', '🎅', '🦌'],
      snow: true,
      lights: true,
      accent: '#c8102e',
      glow: 'rgba(225,29,46,.4)'
    },
    blackfriday: {
      vars: {
        background: '0 0% 4%',
        card: '0 0% 8%',
        'card-2': '0 0% 10%',
        popover: '0 0% 8%',
        primary: '50 100% 50%',
        'primary-foreground': '0 0% 5%',
        secondary: '0 0% 13%',
        muted: '0 0% 16%',
        'muted-foreground': '0 0% 72%',
        accent: '0 88% 56%',
        'accent-foreground': '0 0% 100%',
        border: '48 60% 22%',
        input: '0 0% 12%',
        ring: '50 100% 50%',
        cta: '50 100% 50%',
        'cta-foreground': '0 0% 5%'
      },
      gradient: 'linear-gradient(135deg,#000000 0%,#1a1500 55%,#5c4a00 130%)',
      banner: '', // sin banner superior: la campaña va en los banners del home
      emojis: [],
      sparkles: true,
      accent: '#ffd400',
      glow: 'rgba(255,212,0,.5)'
    },
    // Metroid Ravenous (enero 2027). Paleta tomada del arte oficial: cielo
    // turquesa alienigena, rocas azul profundo, energia rosa neon y el visor
    // amarillo-verde de Samus (que hace de color de CTA).
    metroid: {
      vars: {
        background: '215 60% 6%',
        card: '212 50% 10%',
        'card-2': '212 50% 12%',
        popover: '212 50% 10%',
        primary: '326 100% 58%',
        'primary-foreground': '0 0% 100%',
        secondary: '215 45% 15%',
        muted: '212 30% 18%',
        'muted-foreground': '190 20% 74%',
        accent: '172 85% 48%',
        'accent-foreground': '215 60% 6%',
        border: '200 45% 24%',
        input: '212 40% 13%',
        ring: '326 100% 58%',
        cta: '68 100% 55%',
        'cta-foreground': '215 60% 6%'
      },
      gradient: 'linear-gradient(160deg,#04141f 0%,#07324a 48%,#0f766e 125%)',
      banner: '', // sin cinta superior: la campana va en el hero de la home
      emojis: [],
      motes: true,
      accent: '#ff2aaa',
      glow: 'rgba(255,42,170,.5)'
    }
  };

  function readCache() {
    try { return localStorage.getItem(CACHE_KEY); } catch (e) { return null; }
  }
  function writeCache(v) {
    try { localStorage.setItem(CACHE_KEY, v); } catch (e) { /* ignorar */ }
  }

  function isFullHslSite() {
    var v = getComputedStyle(root).getPropertyValue('--background').trim();
    return v.indexOf('hsl') === 0;
  }

  function buildCss(name, t) {
    var full = isFullHslSite();
    var vars = '';
    for (var k in t.vars) {
      vars += '--' + k + ':' + (full ? 'hsl(' + t.vars[k] + ')' : t.vars[k]) + ';';
    }
    vars += '--gradient-bg:' + t.gradient + ';';
    var a = t.accent;
    var extra = '';
    if (t.lights) {
      extra =
        '#hc-lights{position:fixed;top:0;left:0;right:0;height:16px;z-index:70;pointer-events:none;display:flex;justify-content:space-between;padding:0 6px}' +
        '#hc-lights:before{content:"";position:absolute;left:0;right:0;top:-14px;height:18px;border-bottom:1px solid #222;border-radius:0 0 50% 50%/0 0 100% 100%}' +
        '.hc-bulb{position:relative;width:7px;height:10px;margin-top:3px;border-radius:50% 50% 55% 55%}' +
        '.hc-bulb:nth-child(odd){animation:hc-twinkle 3.6s ease-in-out infinite}' +
        '.hc-bulb:before{content:"";position:absolute;left:2px;top:-3px;width:3px;height:4px;background:#2b2b2b;border-radius:2px}' +
        '@keyframes hc-twinkle{0%,100%{opacity:1}50%{opacity:.55}}' +
        '.hc-snow{position:absolute;top:-4vh;border-radius:50%;background:#fff;opacity:.85;animation:hc-snowfall linear infinite}' +
        '@keyframes hc-snowfall{0%{transform:translate3d(0,-4vh,0)}50%{transform:translate3d(24px,52vh,0)}100%{transform:translate3d(-16px,108vh,0)}}' +
        '#hc-festive-banner{background:repeating-linear-gradient(135deg,#c8102e 0 14px,#a50d25 14px 28px);padding:26px 40px 8px !important}';
    }
    if (name === 'blackfriday') {
      // Cinta de precaucion amarilla/negra + brillo dorado en titulos.
      extra +=
        '#hc-festive-banner{background:repeating-linear-gradient(135deg,#ffd400 0 16px,#111 16px 32px);color:#fff;font-weight:900;letter-spacing:.06em;text-transform:uppercase;' +
          'text-shadow:0 0 4px #000,0 0 4px #000,0 1px 8px #000;border-bottom:2px solid #ffd400}' +
        '#hc-festive-banner button{color:#fff;text-shadow:0 0 4px #000}' +
        'html[data-festive="blackfriday"] h1,html[data-festive="blackfriday"] h2,html[data-festive="blackfriday"] h3{text-shadow:0 2px 6px rgba(0,0,0,.9),0 0 18px rgba(255,212,0,.5)}' +
        'html[data-festive="blackfriday"] p,html[data-festive="blackfriday"] span,html[data-festive="blackfriday"] li,html[data-festive="blackfriday"] a,html[data-festive="blackfriday"] label,html[data-festive="blackfriday"] small{text-shadow:0 1px 3px rgba(0,0,0,.8)}' +
        '.hc-spark{position:absolute;border-radius:50%;background:#ffe45c;opacity:0;animation:hc-glint ease-in-out infinite;box-shadow:0 0 8px 2px rgba(255,212,0,.85),0 0 22px 6px rgba(255,212,0,.35)}' +
        '@keyframes hc-glint{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1.15)}}';
    }
    if (name === 'metroid') {
      // Lineas de escaneo del visor (muy tenues) + particulas de energia que suben.
      extra +=
        'html[data-festive="metroid"] body:after{content:"";position:fixed;inset:0;z-index:39;pointer-events:none;' +
          'background:repeating-linear-gradient(0deg,rgba(0,255,220,.035) 0 1px,transparent 1px 4px)}' +
        'html[data-festive="metroid"] h1,html[data-festive="metroid"] h2,html[data-festive="metroid"] h3{text-shadow:0 2px 6px rgba(0,0,0,.85),0 0 18px rgba(255,42,170,.4)}' +
        '.hc-mote{position:absolute;bottom:-4vh;border-radius:50%;opacity:0;animation:hc-rise linear infinite}' +
        '@keyframes hc-rise{0%{transform:translate3d(0,0,0);opacity:0}12%{opacity:.9}100%{transform:translate3d(34px,-112vh,0);opacity:0}}';
    }
    if (t.bgImage) {
      extra +=
        'html[data-festive="gta6"] body{background:#2a0c40 !important}' +
        'html[data-festive="gta6"] body:before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;' +
          'background:linear-gradient(rgba(30,8,50,.35),rgba(30,8,50,.62)),url(' + t.bgImage + ') center 75%/cover no-repeat}' +
        'html[data-festive="gta6"] .page-gradient{background:none !important}' +
        '#hc-festive-banner{background:linear-gradient(90deg,#ff2e93,#ff9e4a,#ff2e93);color:#2a0845;text-shadow:none;font-weight:800}' +
        '#hc-festive-banner button{color:#2a0845}' +
        'html[data-festive="gta6"] h1,html[data-festive="gta6"] h2,html[data-festive="gta6"] h3{text-shadow:0 2px 6px rgba(20,5,35,.8),0 0 18px rgba(255,46,147,.45)}' +
        'html[data-festive="gta6"] p,html[data-festive="gta6"] span,html[data-festive="gta6"] li,html[data-festive="gta6"] a,html[data-festive="gta6"] label,html[data-festive="gta6"] small{text-shadow:0 1px 3px rgba(20,5,35,.75)}';
    }
    return extra + (
      'html[data-festive="' + name + '"]{' + vars + '}' +
      'html[data-festive="' + name + '"] body{background-color:' +
        (full ? 'hsl(' + t.vars.background + ')' : 'hsl(' + t.vars.background + ')') + ';}' +
      '#hc-festive-banner{position:relative;z-index:60;text-align:center;font:600 13px/1.3 ui-sans-serif,system-ui,sans-serif;' +
        'padding:7px 40px;color:#fff;background:linear-gradient(90deg,#1a0a00,' + a + ',#1a0a00);letter-spacing:.02em;' +
        'text-shadow:0 1px 2px rgba(0,0,0,.5)}' +
      '#hc-festive-banner button{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;' +
        'color:#fff;font-size:16px;cursor:pointer;opacity:.8}' +
      '#hc-festive-layer{position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden}' +
      '.hc-fx{position:absolute;top:-8vh;will-change:transform;animation:hc-fall linear infinite}' +
      '@keyframes hc-fall{0%{transform:translate3d(0,-8vh,0) rotate(0)}50%{transform:translate3d(30px,55vh,0) rotate(180deg)}100%{transform:translate3d(-20px,112vh,0) rotate(360deg)}}' +
      '.hc-corner{position:fixed;top:0;width:110px;height:110px;pointer-events:none;z-index:41;opacity:.4}' +
      '.hc-corner.l{left:0}.hc-corner.r{right:0;transform:scaleX(-1)}' +
      'html[data-festive="' + name + '"] a:hover,html[data-festive="' + name + '"] button:hover{text-shadow:0 0 12px ' + t.glow + '}' +
      '@media (max-width:640px){.hc-corner{width:70px;height:70px}}' +
      '@media (prefers-reduced-motion:reduce){.hc-fx,.hc-snow,.hc-spark,.hc-mote{animation:none;display:none}.hc-bulb{animation:none!important}}'
    );
  }

  // Telarana (SVG) para las esquinas; en Navidad se reemplaza por copos.
  var WEB =
    '<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e8e8e8" stroke-width="1.2">' +
    '<path d="M0 0 L150 0 M0 0 L0 150 M0 0 L130 80 M0 0 L80 130 M0 0 L148 38 M0 0 L38 148"/>' +
    '<path d="M30 0 Q22 22 0 30 M60 0 Q42 42 0 60 M90 0 Q62 62 0 90 M120 0 Q82 82 0 120"/>' +
    '<circle cx="62" cy="62" r="3" fill="#e8e8e8" stroke="none"/></svg>';


  function apply(name) {
    var t = THEMES[name];
    if (!t || document.getElementById('hc-festive-css')) return;
    root.setAttribute('data-festive', name);

    var style = document.createElement('style');
    style.id = 'hc-festive-css';
    style.textContent = buildCss(name, t);
    document.head.appendChild(style);

    function decorate() {
      if (document.getElementById('hc-festive-layer')) return;
      // Banner superior (descartable por sesion).
      var dismissed = false;
      try { dismissed = sessionStorage.getItem('hc_festive_banner_x') === '1'; } catch (e) { /* ignorar */ }
      if (!dismissed && t.banner) {
        var b = document.createElement('div');
        b.id = 'hc-festive-banner';
        b.textContent = t.banner;
        var x = document.createElement('button');
        x.setAttribute('aria-label', 'Cerrar');
        x.textContent = '×';
        x.onclick = function () {
          b.remove();
          try { sessionStorage.setItem('hc_festive_banner_x', '1'); } catch (e) { /* ignorar */ }
        };
        b.appendChild(x);
        document.body.insertBefore(b, document.body.firstChild);
      }

      // Capa de elementos cayendo, moderada: menos aun en celular.
      var phone = window.innerWidth <= 640;
      var falling = phone ? 3 : 5;
      var flakes = phone ? 8 : 14;
      var layer = document.createElement('div');
      layer.id = 'hc-festive-layer';
      layer.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < (t.emojis.length ? falling : 0); i++) {
        var s = document.createElement('span');
        s.className = 'hc-fx';
        s.textContent = t.emojis[i % t.emojis.length];
        s.style.left = (i * 100 / falling + 6) + 'vw';
        s.style.fontSize = 16 + (i % 4) * 7 + 'px';
        s.style.animationDuration = 22 + (i % 5) * 4 + 's';
        s.style.animationDelay = -(i * 5.3) + 's';
        s.style.opacity = '.6';
        layer.appendChild(s);
      }
      if (t.sparkles) {
        // Destellos dorados fijos que titilan (sin caer): 22 puntos repartidos.
        for (var q = 0; q < 22; q++) {
          var sp = document.createElement('span');
          sp.className = 'hc-spark';
          var d = 2 + (q % 3);
          sp.style.width = sp.style.height = d + 'px';
          sp.style.left = (q * 13.7 + (q % 4) * 5) % 97 + 'vw';
          sp.style.top = (q * 29.3 + (q % 5) * 7) % 94 + 'vh';
          sp.style.animationDuration = 2.6 + (q % 5) * 0.9 + 's';
          sp.style.animationDelay = -(q * 0.7) + 's';
          layer.appendChild(sp);
        }
      }
      if (t.motes) {
        // Particulas de energia (rosa y turquesa) que suben despacio: 24 puntos.
        var moteCols = ['#ff2aaa', '#2af5dc'];
        for (var m = 0; m < 24; m++) {
          var mote = document.createElement('span');
          mote.className = 'hc-mote';
          var md = 2 + (m % 3);
          var mc = moteCols[m % 2];
          mote.style.width = mote.style.height = md + 'px';
          mote.style.background = mc;
          mote.style.boxShadow = '0 0 8px 2px ' + mc;
          mote.style.left = (m * 11.3 + (m % 4) * 6) % 98 + 'vw';
          mote.style.animationDuration = 11 + (m % 6) * 3 + 's';
          mote.style.animationDelay = -(m * 1.3) + 's';
          layer.appendChild(mote);
        }
      }
      if (t.snow) {
        for (var j = 0; j < flakes; j++) {
          var f = document.createElement('span');
          f.className = 'hc-snow';
          var sz = 3 + (j % 4) * 2;
          f.style.width = f.style.height = sz + 'px';
          f.style.left = (j * 100 / flakes + (j % 5)) % 100 + 'vw';
          f.style.animationDuration = 14 + (j % 7) * 2 + 's';
          f.style.animationDelay = -(j * 2.3) + 's';
          layer.appendChild(f);
        }
      }
      document.body.appendChild(layer);

      if (t.lights) {
        var lights = document.createElement('div');
        lights.id = 'hc-lights';
        lights.setAttribute('aria-hidden', 'true');
        var cols = ['#ff2a2a', '#ffd23f', '#2ecc71', '#3aa0ff'];
        var n = Math.max(8, Math.round(window.innerWidth / 60));
        for (var k = 0; k < n; k++) {
          var bulb = document.createElement('span');
          bulb.className = 'hc-bulb';
          bulb.style.background = cols[k % 4];
          bulb.style.boxShadow = '0 0 6px 1px ' + cols[k % 4];
          bulb.style.animationDelay = (k % 4) * 0.4 + 's';
          lights.appendChild(bulb);
        }
        document.body.appendChild(lights);
      }

      if (name === 'halloween') {
        ['l', 'r'].forEach(function (side) {
          var c = document.createElement('div');
          c.className = 'hc-corner ' + side;
          c.setAttribute('aria-hidden', 'true');
          c.innerHTML = WEB;
          document.body.appendChild(c);
        });
      }
    }

    // El CSS (colores) ya quedo aplicado. La decoracion (banner, capas) toca el
    // <body>: en frontend-v2 (tema desde el servidor) se espera a que React
    // termine de hidratar -- lo avisa <FestiveDecorations/> llamando a
    // window.__hcFestiveDecorate --; insertar antes rompe la hidratacion.
    // En las landings estaticas no hay React hidratando: basta el load.
    if (server) {
      window.__hcFestiveDecorate = decorate;
      if (window.__hcFestiveHydrated) decorate();
    } else if (document.readyState === 'complete') decorate();
    else window.addEventListener('load', decorate, { once: true });
  }

  function clear() {
    ['hc-festive-css', 'hc-festive-banner', 'hc-festive-layer', 'hc-lights'].forEach(function (id) {
      var el = document.getElementById(id); if (el) el.remove();
    });
    Array.prototype.forEach.call(document.querySelectorAll('.hc-corner'), function (el) { el.remove(); });
    root.removeAttribute('data-festive');
  }

  // Sin parpadeo: frontend-v2 manda el tema desde el servidor en
  // window.__hcFestiveTheme (antes de cargar este script, bloqueante en <head>).
  // Las landings estaticas no lo saben de antemano y usan el ultimo tema visto
  // (localStorage); la API solo corrige si cambio.
  var cached = server || readCache();
  if (server) writeCache(server);
  if (cached && cached !== 'none') apply(cached);

  var ctl = window.AbortController ? new AbortController() : null;
  var timer = ctl ? setTimeout(function () { ctl.abort(); }, 4000) : null;
  fetch(API, ctl ? { signal: ctl.signal } : undefined)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (timer) clearTimeout(timer);
      if (!d || typeof d.theme !== 'string') return;
      writeCache(d.theme);
      if (d.theme === cached && document.getElementById('hc-festive-css')) return;
      clear();
      if (d.theme !== 'none') apply(d.theme);
    })
    .catch(function () { /* sin tema si la API no responde */ });
})();
