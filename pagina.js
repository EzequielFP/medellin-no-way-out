// ---------- Lo unico que hay que cambiar cuando el juego este en Google Play ----------
// PRUEBA: el enlace de la prueba cerrada que da Play Console («Participar en la Web»). PLAY: el de la ficha publica.
// Mientras los dos esten vacios, el boton dice «Muy pronto en Google Play». GRUPO: el Grupo de Google abierto que da acceso a la prueba; hay que unirse antes de abrir PRUEBA.
const PRUEBA = 'https://play.google.com/apps/testing/co.nowayout.medellin';
const GRUPO = 'https://groups.google.com/g/medellin-no-way-out';
const PLAY = '';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const flecha = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 2.6v18.8c0 .8.9 1.3 1.6.8l14.2-9.4c.6-.4.6-1.2 0-1.6L6.6 1.8C5.9 1.3 5 1.8 5 2.6z"/></svg>';
for (const d of $$('[data-bajar]')) d.innerHTML = PLAY ? `<a class="boton" href="${PLAY}">${flecha}Descargar en Google Play</a>` : PRUEBA ? `<a class="boton" href="#prueba">${flecha}Pruébalo antes de que salga</a>` : `<span class="boton pronto">${flecha}Muy pronto en Google Play</span>`;
if (PRUEBA && !PLAY) { $('#prueba').hidden = false; $('#entrar').innerHTML = `<a class="boton" href="${GRUPO}">1. Unirme al grupo</a><a class="boton segundo" href="${PRUEBA}">2. Entrar a la prueba</a>`; } // las cuatro paradas: solo salen mientras dura la prueba

const barra = $('.barra'), mide = () => barra.classList.toggle('puesta', scrollY > innerHeight * .55); addEventListener('scroll', mide, { passive: true }); mide();

// los videos solo corren cuando se ven
if (!quieto && !navigator.connection?.saveData) { const ojo = new IntersectionObserver(l => { for (const { target: v, isIntersecting: s } of l) { v.ve = s; s ? v.play().catch(() => {}) : v.pause(); } }, { threshold: .15 }); for (const v of $$('[data-vivo]')) ojo.observe(v); }

// ---------- el tablero de salidas ----------
const BARRIOS = [
  ['candelaria', 'La Candelaria', 'La Plaza Botero, el Palacio de la Cultura y Carabobo, con las fachadas tomadas de fotos de la calle.', 'En el último Metro', 'La Mole'],
  ['santodomingo', 'Santo Domingo', 'Calles angostas, escaleras y una loma larga. La niebla viene detrás, subiendo.', 'Por el metrocable', 'La Madre'],
  ['estadio', 'El Estadio', 'La cancha vacía, el velódromo y las piscinas de la unidad deportiva. Mucho espacio y pocos escondites.', 'En el último Metro', 'La horda'],
  ['comuna13', 'Comuna 13', 'Las escaleras eléctricas, los murales y el mirador, casa sobre casa.', 'En la última cabina', 'La Madre'],
  ['botanico', 'Jardín Botánico', 'El Orquideorama, el Parque Explora y el Parque de los Deseos, entre árboles que no dejan ver lejos.', 'En el último Metro', 'La Mole'],
  ['poblado', 'El Poblado', 'El parque fundacional, la iglesia San José y el parque Lleras, con los negocios cerrados.', 'En el último Metro', 'La horda'],
  ['provenza', 'Provenza', 'La Carrera 35 con sus mesas afuera y nadie sentado en ellas.', 'En la última chiva', 'La horda'],
];
const lista = $('#lista'), cine = $('#cine'), solapas = $('#solapas'), LARGO = Math.max(...BARRIOS.map(b => b[1].length)), ABC = 'ABCDEFGHIJLMNOPRSTUVÍÁ '; let elegido = 0, turno = 0;
solapas.innerHTML = '<i></i>'.repeat(LARGO);
function tablero(t) { const k = ++turno, fin = t.toUpperCase().padEnd(LARGO), cel = [...solapas.children]; cel.forEach((c, i) => { const meta = fin[i] === ' ' ? '' : fin[i]; if (quieto) { c.textContent = meta; return; } let n = 3 + i; const da = () => { if (k !== turno) return; c.classList.remove('gira'); void c.offsetWidth; c.classList.add('gira'); c.textContent = n-- > 0 ? ABC[(i * 7 + n * 5) % ABC.length] : meta; if (n >= 0) setTimeout(da, 62); }; if (c.textContent !== meta || meta) da(); }); }
function escoge(i, foco) { elegido = i; const [id, n, cuenta, sale, cierra] = BARRIOS[i]; [...lista.children].forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; if (k === i && foco) b.focus(); });
  tablero(n); $('#cuenta').textContent = cuenta; $('#sale').textContent = sale; $('#cierra').textContent = cierra; $('#pantalla').setAttribute('aria-labelledby', 'b-' + id); cine.poster = `img/${id}.webp`; cine.src = `video/${id}.mp4`; if (cine.ve && !quieto) cine.play().catch(() => {}); }
BARRIOS.forEach(([id, n], i) => { const b = document.createElement('button'); Object.assign(b, { type: 'button', id: 'b-' + id, textContent: n, onclick: () => escoge(i) }); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'pantalla'); lista.append(b); });
lista.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); escoge((elegido + d + BARRIOS.length) % BARRIOS.length, true); });
escoge(3); // arranca en otro barrio: el primero ya esta en la portada

// ---------- del mapa al juego ----------
{ const c = $('#corre'), r = c.querySelector('input'); r.oninput = () => c.style.setProperty('--x', r.value + '%'); }

// ---------- capturas ----------
$('#tira').innerHTML = [['1', 'La Mole, en la Plaza Botero'], ['2', 'Carabobo, en el centro'], ['3', 'La Madre, en Santo Domingo'], ['4', 'Provenza'], ['5', 'El último Metro, en el Parque Berrío'], ['6', 'El mirador de la Comuna 13'], ['7', 'La horda llega a la plaza'], ['9', 'El Estadio'], ['8', 'El inicio del juego']].map(([n, t]) => `<figure><img src="img/captura_${n}.webp" width="1280" height="720" alt="Captura del juego: ${t}" loading="lazy"><figcaption>${t}</figcaption></figure>`).join('');

// En el celular cada marca trae su propia letra: el titulo se mide y se ajusta para llenar el ancho justo
const titulo = document.querySelector('.nwo');
if (titulo) { const ajusta = () => { titulo.style.fontSize = ''; if (innerWidth > 820) return; const r = document.createRange(); r.selectNodeContents(titulo); const a = r.getBoundingClientRect().width; if (a) titulo.style.fontSize = Math.min(parseFloat(getComputedStyle(titulo).fontSize) * titulo.parentElement.clientWidth / a * .985, 190) + 'px'; }; ajusta(); addEventListener('resize', ajusta); }
