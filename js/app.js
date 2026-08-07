/* ═══════════════════════════════════════════════════════════
   Estancia's Bakery — site engine
   Every lead ends as a pre-written text to the bakery's phone.
   ═══════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────
   CONFIG — the only block you need to edit
   ───────────────────────────────────────────── */
const CONFIG = {
  phone:        '+12037267730',      // where texts + calls go
  phoneDisplay: '(203) 726-7730',
  whatsapp:     '12037267730',       // digits only, no +
  tz:           'America/New_York',
  // OPTIONAL: paste a free Formspree / Zapier / Make webhook URL here and every
  // completed order is ALSO posted there, so nothing is lost if the customer
  // never presses send in their Messages app. Leave '' to disable.
  leadWebhook:  '',
  // Tue–Sat 6a–8p · Sun 6a–2p · Mon closed   [0=Sun … 6=Sat]
  hours: { 0:[6,14], 1:null, 2:[6,20], 3:[6,20], 4:[6,20], 5:[6,20], 6:[6,20] }
};

/* ─────────────────────────────────────────────
   GALLERY — her real Instagram work
   ───────────────────────────────────────────── */
const GALLERY = [
  { f:'cake-crown-tiers', c:'bodas',    es:'Tres pisos con corona, para una quinceañera',      en:'Three-tier cake with crown, for a quinceañera' },
  { f:'cake-50th',        c:'cumple',   es:'Cumpleaños 50, negro con drip dorado',             en:'50th birthday, black with gold drip' },
  { f:'cake-frozen',      c:'infantil', es:'Frozen, para los 4 años de Juliana',               en:'Frozen theme, for Juliana’s 4th birthday' },
  { f:'cake-goku',        c:'infantil', es:'Dragon Ball Z, pintado a mano',                    en:'Dragon Ball Z, hand-painted' },
  { f:'cake-barbie',      c:'tema',     es:'Barbie, para un cumpleaños de adultos',            en:'Barbie, for a grown-up birthday' },
  { f:'cake-chelsea',     c:'tema',     es:'Chelsea FC, con balones de azúcar',           en:'Chelsea FC, with sugar footballs' },
  { f:'cake-soccer',      c:'infantil', es:'Fútbol, con cancha y portería',          en:'Soccer, with pitch and goal' },
  { f:'cake-corona',      c:'tema',     es:'Corona Extra, con hielo y limón de azúcar', en:'Corona Extra, with sugar ice and lime' },
  { f:'cake-heart-gold',  c:'cumple',   es:'Corazón en dorado y negro',                   en:'Heart cake in gold and black' },
  { f:'pan-artesanal',    c:'pan',      es:'Pan del día, recién horneado',           en:'Daily bread, fresh from the oven' },
  { f:'shop',             c:'pan',      es:'Nuestra tienda en Evergreen St',                   en:'Our shop on Evergreen St' }
];

/* ─────────────────────────────────────────────
   i18n
   ───────────────────────────────────────────── */
const I18N = {
es:{
 'skip':'Ir a pedir tu pastel','brand.sub':'Bakery · Bridgeport',
 'nav.gallery':'Galería','nav.how':'Cómo funciona','nav.services':'Para tu evento','nav.visit':'Visítanos','nav.cta':'Diseña tu pastel',
 'rib.1':'Pasteles personalizados','rib.2':'Hecho a mano en Bridgeport','rib.3':'Ordena por mensaje de texto','rib.4':'Quinceañeras · Bodas · Infantiles','rib.5':'Pan fresco todos los días',
 'hero.eyebrow':'Panadería familiar · Bridgeport, CT','hero.h1a':'Un pastel para','hero.h1b':'cada celebración',
 'hero.lead':'Cuéntanos qué estás celebrando y la cotización llega directo a tu teléfono. Sin formularios largos, sin esperar días — un mensaje y listo.',
 'hero.cta1':'Diseña tu pastel →','hero.cta2':'Ver nuestro trabajo','hero.micro':'Normalmente respondemos el mismo día ·',
 'tr.1b':'Desde cero','tr.1s':'Cada pastel, hecho a mano','tr.2b':'Por texto','tr.2s':'Sin apps, sin formularios',
 'tr.3b':'Cualquier tema','tr.3s':'Tú lo imaginas, lo horneamos','tr.4b':'Español e inglés','tr.4s':'Como te sientas cómoda',
 'how.eyebrow':'Así de fácil','how.h2':'Tres pasos y tu pastel está en camino',
 'how.s1h':'Diseña tu pastel','how.s1p':'Elige la ocasión, la fecha, cuántas personas y el tema. Toma menos de un minuto.',
 'how.s2h':'Llega a su teléfono','how.s2p':'Tu pedido se convierte en un mensaje de texto listo para enviar. Un toque y lo recibimos.',
 'how.s3h':'Confirmamos y horneamos','how.s3p':'Te respondemos con el precio y la hora de recogida. Tú solo llegas por tu pastel.',
 'gal.eyebrow':'Nuestro trabajo','gal.h2':'Pasteles que hemos hecho','gal.note':'Fotos reales de pedidos entregados. ¿Ves algo que te guste? Menciónalo en tu mensaje.',
 'f.all':'Todos','f.kids':'Infantiles','f.bday':'Cumpleaños','f.wed':'Bodas & XV','f.theme':'Temáticos','f.bread':'Pan & postres',
 'ord.eyebrow':'Diseña tu pastel','ord.h2':'Cuéntanos qué celebras','ord.sub':'Cada respuesta arma tu mensaje. Al final lo envías con un toque — llega directo al teléfono de la pastelería.',
 'q1':'¿Qué estás celebrando?','o.bday':'Cumpleaños','o.kids':'Infantil','o.xv':'Quinceañera','o.baby':'Baby shower','o.wed':'Boda','o.other':'Otro',
 'q2':'¿Para qué día lo necesitas?','rush':'⚡ Es muy pronto — puede que sí podamos. Envía el mensaje y te confirmamos rápido, o llámanos.','h2hint':'Con 3–5 días de anticipación conseguimos cualquier diseño.',
 'q3':'¿Para cuántas personas?','s.small':'Reunión pequeña','s.mid':'Fiesta familiar','s.big':'Evento grande','s.huge':'Varios pisos',
 'q4':'¿Cómo lo imaginas?','q4ph':'Ej: tema Frozen, colores azul y plata, con el nombre "Juliana" y el número 4','h4hint':'Colores, personaje, nombre, edad — todo ayuda. Si viste algo en la galería, dinos cuál.',
 'q5':'¿Qué sabor?','fl.van':'Vainilla','fl.choc':'Chocolate','fl.guava':'Guayaba c/ queso','fl.carrot':'Zanahoria','fl.help':'Recomiéndenme',
 'q6':'¿A nombre de quién?','q6ph':'Tu nombre','ff.pick':'Recojo en la tienda','ff.del':'Pregunto por entrega',
 'q7':'Tu mensaje está listo','phone.to':'Para','send.sms':'Enviar por mensaje de texto','send.wa':'Enviar por WhatsApp','send.call':'Llamar','send.copy':'Copiar mensaje',
 'send.note':'Se abrirá tu app de mensajes con todo ya escrito. Solo presiona enviar.',
 'wiz.back':'← Atrás','wiz.next':'Siguiente →',
 'svc.eyebrow':'Para tu evento','svc.h2':'Lo que horneamos',
 'svc.1h':'Pasteles infantiles','svc.1p':'Personajes, colores y el nombre de tu peque. Frozen, Dragon Ball, fútbol, lo que pidan.',
 'svc.2h':'Quinceañeras & bodas','svc.2p':'Varios pisos, corona, flores y detalles en dorado o plata. Para el día que no se olvida.',
 'svc.3h':'Baby showers','svc.3p':'Suaves, tiernos y en el color del tema. Con el nombre del bebé si ya lo tienen.',
 'svc.4h':'Pasteles temáticos','svc.4p':'De tu equipo, tu marca favorita o esa broma que solo entiende la familia. Nos encantan.',
 'svc.5h':'Porciones & postres','svc.5p':'Flan, postres individuales y porciones listas para llevar todos los días.',
 'svc.6h':'Pan del día','svc.6p':'Pan fresco horneado desde temprano. Pasa por la mañana y huele la diferencia.',
 'vis.eyebrow':'Visítanos','vis.h2':'Estamos en Evergreen St','vis.p':'Somos una panadería familiar en Bridgeport. Pasa a ver los modelos en persona, prueba el pan del día, y platicamos tu pastel sin compromiso.',
 'vis.hours':'Horario','vis.cta':'Diseña tu pastel','vis.dir':'Cómo llegar',
 'faq.eyebrow':'Antes de pedir','faq.h2':'Preguntas frecuentes',
 'faq.q1':'¿Con cuánta anticipación debo pedir?','faq.a1':'Para pasteles personalizados pedimos de 3 a 5 días. Para varios pisos, bodas y quinceañeras, una o dos semanas. ¿Es para mañana? Escríbenos igual — muchas veces sí se puede.',
 'faq.q2':'¿Cuánto cuesta un pastel?','faq.a2':'Depende del tamaño y del diseño. Por eso preferimos verlo contigo: manda tu mensaje con la ocasión y cuántas personas, y te damos el precio exacto el mismo día.',
 'faq.q3':'¿Hacen entregas?','faq.a3':'La mayoría de los pedidos se recogen en la tienda. Para eventos grandes pregúntanos por entrega en tu mensaje y lo coordinamos.',
 'faq.q4':'¿Pueden copiar un diseño que vi?','faq.a4':'Sí. Mándanos la foto por mensaje o WhatsApp después de tu pedido y lo adaptamos a tu tamaño y colores.',
 'faq.q5':'¿Y las alergias?','faq.a5':'Dinos en tu mensaje qué ingrediente hay que evitar y te decimos con honestidad si podemos hacerlo. Trabajamos en una cocina con nueces, leche, huevo y trigo.',
 'faq.q6':'¿Hablan español?','faq.a6':'¡Claro! Español e inglés, como te sientas más cómoda. Escríbenos en el idioma que quieras.',
 'fin.h':'Que tu próxima celebración sepa a algo especial','fin.p':'Un mensaje es todo lo que hace falta para empezar.','fin.cta':'Diseña tu pastel →',
 'foot.tag':'Panadería y pastelería familiar en Bridgeport, Connecticut.','foot.contact':'Contacto','foot.follow':'Síguenos','bar.order':'Diseña tu pastel',
 // dynamic
 '_open':'Abierto ahora','_shut':'Cerrado ahora','_opens':'Abre','_until':'hasta las','_closed':'Cerrado','_step':'Paso','_of':'de','_copied':'¡Copiado!','_pick':'Elige una opción','_needdate':'Elige la fecha','_needname':'Escribe tu nombre',
 '_days':['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']
},
en:{
 'skip':'Skip to ordering','brand.sub':'Bakery · Bridgeport',
 'nav.gallery':'Gallery','nav.how':'How it works','nav.services':'For your event','nav.visit':'Visit us','nav.cta':'Design your cake',
 'rib.1':'Custom celebration cakes','rib.2':'Handmade in Bridgeport','rib.3':'Order by text message','rib.4':'Quinceañeras · Weddings · Kids','rib.5':'Fresh bread every day',
 'hero.eyebrow':'Family bakery · Bridgeport, CT','hero.h1a':'A cake for','hero.h1b':'every celebration',
 'hero.lead':'Tell us what you’re celebrating and your quote comes straight to your phone. No long forms, no waiting days — one text and you’re done.',
 'hero.cta1':'Design your cake →','hero.cta2':'See our work','hero.micro':'We usually reply the same day ·',
 'tr.1b':'From scratch','tr.1s':'Every cake, made by hand','tr.2b':'Just text','tr.2s':'No apps, no forms',
 'tr.3b':'Any theme','tr.3s':'You imagine it, we bake it','tr.4b':'Español & English','tr.4s':'Whichever you prefer',
 'how.eyebrow':'It’s this easy','how.h2':'Three steps and your cake is on its way',
 'how.s1h':'Design your cake','how.s1p':'Pick the occasion, the date, how many people and the theme. Takes under a minute.',
 'how.s2h':'It lands on her phone','how.s2p':'Your order becomes a text message, already written. One tap and we have it.',
 'how.s3h':'We confirm and bake','how.s3p':'We text back with the price and pickup time. All you do is come get your cake.',
 'gal.eyebrow':'Our work','gal.h2':'Cakes we’ve made','gal.note':'Real photos of orders we’ve delivered. See something you love? Mention it in your message.',
 'f.all':'All','f.kids':'Kids','f.bday':'Birthdays','f.wed':'Weddings & XV','f.theme':'Themed','f.bread':'Bread & sweets',
 'ord.eyebrow':'Design your cake','ord.h2':'Tell us what you’re celebrating','ord.sub':'Every answer builds your message. At the end you send it with one tap — straight to the bakery’s phone.',
 'q1':'What are you celebrating?','o.bday':'Birthday','o.kids':'Kid’s party','o.xv':'Quinceañera','o.baby':'Baby shower','o.wed':'Wedding','o.other':'Something else',
 'q2':'What day do you need it?','rush':'⚡ That’s soon — we may still be able to. Send the message and we’ll confirm fast, or give us a call.','h2hint':'With 3–5 days’ notice we can pull off any design.',
 'q3':'How many people?','s.small':'Small gathering','s.mid':'Family party','s.big':'Big event','s.huge':'Multiple tiers',
 'q4':'How do you picture it?','q4ph':'e.g. Frozen theme, blue and silver, with the name "Juliana" and the number 4','h4hint':'Colors, character, name, age — it all helps. Saw something in the gallery? Tell us which one.',
 'q5':'Which flavor?','fl.van':'Vanilla','fl.choc':'Chocolate','fl.guava':'Guava & cheese','fl.carrot':'Carrot','fl.help':'Recommend one',
 'q6':'What name is it under?','q6ph':'Your name','ff.pick':'I’ll pick it up','ff.del':'Asking about delivery',
 'q7':'Your message is ready','phone.to':'To','send.sms':'Send as a text message','send.wa':'Send on WhatsApp','send.call':'Call','send.copy':'Copy message',
 'send.note':'Your messages app opens with everything written. Just press send.',
 'wiz.back':'← Back','wiz.next':'Next →',
 'svc.eyebrow':'For your event','svc.h2':'What we bake',
 'svc.1h':'Kids’ cakes','svc.1p':'Characters, colors and your little one’s name. Frozen, Dragon Ball, soccer — whatever they ask for.',
 'svc.2h':'Quinceañeras & weddings','svc.2p':'Multiple tiers, crowns, flowers and gold or silver detail. For the day nobody forgets.',
 'svc.3h':'Baby showers','svc.3p':'Soft, sweet and in your theme colors. With the baby’s name if you have one.',
 'svc.4h':'Themed cakes','svc.4p':'Your team, your favorite brand, or the joke only your family gets. These are our favorites.',
 'svc.5h':'Slices & desserts','svc.5p':'Flan, individual desserts and ready-to-go slices, every day.',
 'svc.6h':'Fresh daily bread','svc.6p':'Baked from early morning. Come by in the morning and smell the difference.',
 'vis.eyebrow':'Visit us','vis.h2':'We’re on Evergreen St','vis.p':'We’re a family bakery in Bridgeport. Come see the designs in person, try the bread of the day, and talk through your cake — no pressure.',
 'vis.hours':'Hours','vis.cta':'Design your cake','vis.dir':'Get directions',
 'faq.eyebrow':'Before you order','faq.h2':'Common questions',
 'faq.q1':'How far ahead should I order?','faq.a1':'For custom cakes we ask for 3 to 5 days. For multi-tier, weddings and quinceañeras, one to two weeks. Need it tomorrow? Message us anyway — often we can.',
 'faq.q2':'How much does a cake cost?','faq.a2':'It depends on size and design. That’s why we’d rather work it out with you: send your message with the occasion and headcount, and we’ll give you the exact price the same day.',
 'faq.q3':'Do you deliver?','faq.a3':'Most orders are picked up at the shop. For larger events, ask about delivery in your message and we’ll work it out.',
 'faq.q4':'Can you recreate a design I saw?','faq.a4':'Yes. Send us the photo by text or WhatsApp after your order and we’ll adapt it to your size and colors.',
 'faq.q5':'What about allergies?','faq.a5':'Tell us in your message which ingredient to avoid and we’ll be honest about whether we can do it. We bake in a kitchen with nuts, milk, egg and wheat.',
 'faq.q6':'¿Hablan español?','faq.a6':'Yes — Spanish and English, whichever you’re most comfortable in. Write to us in either.',
 'fin.h':'Make your next celebration taste like something special','fin.p':'One message is all it takes to start.','fin.cta':'Design your cake →',
 'foot.tag':'Family-owned bakery and cake shop in Bridgeport, Connecticut.','foot.contact':'Contact','foot.follow':'Follow','bar.order':'Design your cake',
 '_open':'Open now','_shut':'Closed now','_opens':'Opens','_until':'til','_closed':'Closed','_step':'Step','_of':'of','_copied':'Copied!','_pick':'Pick an option','_needdate':'Choose the date','_needname':'Add your name',
 '_days':['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
}};

/* Option values are stored in Spanish (canonical) so saved orders survive a
   language switch. This translates them at message-build time so the text she
   receives is never half English, half Spanish. */
const VAL_EN = {
  'Cumpleaños':'Birthday','Cumpleaños infantil':'Kid’s birthday','Quinceañera':'Quinceañera',
  'Baby shower':'Baby shower','Boda':'Wedding','Otro evento':'Other event',
  '10–15 personas':'10–15 people','20–30 personas':'20–30 people',
  '40–60 personas':'40–60 people','80+ personas / varios pisos':'80+ people / multi-tier',
  'Vainilla':'Vanilla','Chocolate':'Chocolate','Tres leches':'Tres leches',
  'Guayaba con queso':'Guava & cheese','Zanahoria':'Carrot',
  'No estoy segura — recomiéndenme':'Not sure — please recommend',
  'Recojo en la tienda':'Picking up at the shop','Pregunto por entrega':'Asking about delivery'
};

const $  = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];

let LANG = 'es';
const t = k => (I18N[LANG] && I18N[LANG][k]) ?? k;
const val = v => (LANG === 'en' && VAL_EN[v]) ? VAL_EN[v] : v;

/* ─────────────────────────────────────────────
   LANGUAGE
   ───────────────────────────────────────────── */
function setLang(l, save=true){
  LANG = (l === 'en') ? 'en' : 'es';
  document.documentElement.lang = LANG;
  if (save) { try{ localStorage.setItem('eb_lang', LANG); }catch(e){} }

  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('.lang__btn').forEach(b => b.classList.toggle('is-on', b.dataset.lang === LANG));

  renderGallery(currentFilter);
  renderReel();
  renderHours();
  renderStatus();
  updateProgress();
  buildMessage();
}

/* ─────────────────────────────────────────────
   HOURS — always the bakery's clock, not the visitor's
   ───────────────────────────────────────────── */
function nyNow(){
  const p = new Intl.DateTimeFormat('en-US',{
    timeZone:CONFIG.tz, weekday:'short', hour:'numeric', minute:'numeric', hour12:false
  }).formatToParts(new Date());
  const g = k => p.find(x => x.type === k)?.value;
  const dayIdx = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday'));
  let h = parseInt(g('hour'),10); if (h === 24) h = 0;
  return { day: dayIdx, mins: h*60 + parseInt(g('minute'),10) };
}
const fmtHr = h => {
  const ampm = h >= 12 ? 'pm' : 'am';
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}${ampm}`;
};
function renderStatus(){
  const { day, mins } = nyNow();
  const today = CONFIG.hours[day];
  const el = $('#status'), txt = $('#statusText');
  if (!el) return;
  const isOpen = !!today && mins >= today[0]*60 && mins < today[1]*60;
  el.classList.toggle('is-open', isOpen);
  el.classList.toggle('is-shut', !isOpen);
  if (isOpen){
    txt.textContent = `${t('_open')} · ${t('_until')} ${fmtHr(today[1])}`;
  } else {
    let d = day, hop = 0;
    while (hop < 8){
      const cand = CONFIG.hours[d];
      if (cand && !(d === day && mins >= cand[0]*60)) break;
      d = (d+1) % 7; hop++;
    }
    const nx = CONFIG.hours[d];
    const when = (d === day) ? '' : ` ${t('_days')[d]}`;
    txt.textContent = nx ? `${t('_shut')} · ${t('_opens')}${when} ${fmtHr(nx[0])}` : t('_shut');
  }
}
function renderHours(){
  const tb = $('#hours tbody'); if (!tb) return;
  const { day } = nyNow();
  const order = [2,3,4,5,6,0,1];
  tb.innerHTML = order.map(d => {
    const h = CONFIG.hours[d];
    return `<tr class="${d===day?'is-today':''}"><td>${t('_days')[d]}</td><td>${h?`${fmtHr(h[0])} – ${fmtHr(h[1])}`:t('_closed')}</td></tr>`;
  }).join('');
  const fh = $('#footHours');
  if (fh){
    const d = t('_days');
    fh.innerHTML = `${d[2].slice(0,3)}–${d[6].slice(0,3)} · 6am – 8pm<br>${d[0]} · 6am – 2pm<br>${d[1]} · ${t('_closed')}`;
  }
}

/* ─────────────────────────────────────────────
   GALLERY
   ───────────────────────────────────────────── */
let currentFilter = 'all';
function renderGallery(filter='all'){
  const g = $('#grid'); if (!g) return;
  currentFilter = filter;
  g.innerHTML = GALLERY.map((it,i) => {
    const hide = (filter !== 'all' && it.c !== filter) ? ' is-hidden' : '';
    return `<button class="card${hide}" data-i="${i}" data-cat="${it.c}" aria-label="${it[LANG]}">
      <img src="img/gallery/${it.f}.webp" alt="${it[LANG]}" loading="lazy" decoding="async" width="480" height="640">
      <span class="card__cap">${it[LANG]}</span>
    </button>`;
  }).join('');
}

/* hero marquee — two counter-scrolling rows of her real cakes.
   Each track holds the set twice so the -50% keyframe loops seamlessly. */
function renderReel(){
  const a = $('#reelA'), b = $('#reelB');
  if (!a || !b) return;
  const cakes = GALLERY.filter(it => it.f !== 'shop');
  const half = Math.ceil(cakes.length / 2);
  const build = list => list.concat(list).map(it =>
    `<figure class="reel__c" data-f="${it.f}"><img src="img/gallery/${it.f}.webp" alt="${it[LANG]}" loading="lazy" decoding="async" width="480" height="640"></figure>`
  ).join('');
  a.innerHTML = build(cakes.slice(0, half));
  b.innerHTML = build(cakes.slice(half));
}

/* lightbox */
let lbIdx = 0;
function lbShow(i){
  const list = GALLERY.filter(it => currentFilter === 'all' || it.c === currentFilter);
  const item = GALLERY[i];
  lbIdx = list.indexOf(item);
  $('#lbImg').src = `img/gallery/${item.f}.webp`;
  $('#lbImg').alt = item[LANG];
  $('#lbCap').textContent = item[LANG];
  $('#lb').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#lbX').focus();
}
function lbStep(d){
  const list = GALLERY.filter(it => currentFilter === 'all' || it.c === currentFilter);
  lbIdx = (lbIdx + d + list.length) % list.length;
  const item = list[lbIdx];
  $('#lbImg').src = `img/gallery/${item.f}.webp`;
  $('#lbImg').alt = item[LANG];
  $('#lbCap').textContent = item[LANG];
}
function lbClose(){ $('#lb').hidden = true; document.body.style.overflow = ''; }

/* ─────────────────────────────────────────────
   THE ORDER WIZARD
   ───────────────────────────────────────────── */
const STEPS = 7;
let step = 1;
const data = { occasion:'', date:'', size:'', theme:'', flavor:'', name:'', fulfil:'' };

try {
  const saved = JSON.parse(localStorage.getItem('eb_order') || '{}');
  Object.keys(data).forEach(k => { if (saved[k]) data[k] = saved[k]; });
} catch(e){}
const persist = () => { try{ localStorage.setItem('eb_order', JSON.stringify(data)); }catch(e){} };

function showStep(n){
  step = Math.min(Math.max(n,1), STEPS);
  $$('.step').forEach(s => s.classList.toggle('is-on', +s.dataset.step === step));
  $('#back').hidden = step === 1;
  $('#next').hidden = step === STEPS;
  updateProgress();
  if (step === STEPS) buildMessage();
}
function updateProgress(){
  const bar = $('#progBar'); if (!bar) return;
  bar.style.width = `${(step/STEPS)*100}%`;
  $('#progTxt').textContent = `${t('_step')} ${step} ${t('_of')} ${STEPS}`;
}

function flash(el, msg){
  let n = el.parentNode.querySelector('.rush.tmp');
  if (!n){
    n = document.createElement('p');
    n.className = 'rush tmp';
    el.parentNode.appendChild(n);
  }
  n.textContent = msg;
  clearTimeout(n._t);
  n._t = setTimeout(() => n.remove(), 2600);
}
function validate(){
  const cur = $(`.step[data-step="${step}"]`);
  if (step === 1 && !data.occasion){ flash($('.opts[data-field="occasion"]'), t('_pick')); return false; }
  if (step === 2 && !data.date){ flash($('#when'), t('_needdate')); $('#when').focus(); return false; }
  if (step === 3 && !data.size){ flash($('.opts[data-field="size"]'), t('_pick')); return false; }
  if (step === 5 && !data.flavor){ flash($('.opts[data-field="flavor"]'), t('_pick')); return false; }
  if (step === 6 && !data.name.trim()){ flash($('#who'), t('_needname')); $('#who').focus(); return false; }
  return true;
}

/* date helpers — parse as LOCAL, never UTC (avoids the off-by-one-day bug) */
function parseDate(v){
  if (!v) return null;
  const [y,m,d] = v.split('-').map(Number);
  return new Date(y, m-1, d);
}
function niceDate(v){
  const d = parseDate(v); if (!d) return '';
  return new Intl.DateTimeFormat(LANG === 'es' ? 'es-US' : 'en-US',
    { weekday:'long', day:'numeric', month:'long' }).format(d);
}
function daysOut(v){
  const d = parseDate(v); if (!d) return 99;
  const now = new Date(); now.setHours(0,0,0,0);
  return Math.round((d - now) / 86400000);
}

/* ─── the message that lands on her phone ─── */
function buildMessage(){
  const L = LANG === 'es';
  const lines = [];
  lines.push(L ? 'Hola Estancia’s Bakery 👋 Quiero pedir un pastel.'
               : 'Hi Estancia’s Bakery 👋 I’d like to order a cake.');
  lines.push('');
  const row = (label, val) => { if (val) lines.push(`• ${label}: ${val}`); };
  row(L?'Ocasión':'Occasion', val(data.occasion));
  row(L?'Fecha':'Date', data.date ? niceDate(data.date) : '');
  row(L?'Personas':'People', val(data.size));
  row(L?'Diseño':'Design', data.theme.trim());
  row(L?'Sabor':'Flavor', val(data.flavor));
  row(L?'Nombre':'Name', data.name.trim());
  row(L?'Entrega':'Pickup', val(data.fulfil));
  if (data.date && daysOut(data.date) <= 2){
    lines.push('');
    lines.push(L ? '(Sé que es pronto — ¿alcanzan?)' : '(I know it’s short notice — is it possible?)');
  }
  lines.push('');
  lines.push(L ? '¿Me pueden dar el precio y confirmar disponibilidad? ¡Gracias!'
               : 'Could you send me the price and confirm availability? Thank you!');
  const msg = lines.join('\n');

  const pv = $('#preview'); if (pv) pv.textContent = msg;
  const enc = encodeURIComponent(msg);
  // `?&body=` is the form that works on BOTH iOS and Android
  const sms = $('#sendSms'); if (sms) sms.href = `sms:${CONFIG.phone}?&body=${enc}`;
  const wa  = $('#sendWa');  if (wa)  wa.href  = `https://wa.me/${CONFIG.whatsapp}?text=${enc}`;
  const cl  = $('#sendCall');if (cl)  cl.href  = `tel:${CONFIG.phone}`;
  return msg;
}

/* optional backup capture so a lead is never lost */
function postLead(){
  if (!CONFIG.leadWebhook) return;
  try {
    fetch(CONFIG.leadWebhook, {
      method:'POST', mode:'no-cors',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ ...data, message: buildMessage(), lang: LANG, at: new Date().toISOString() })
    }).catch(()=>{});
  } catch(e){}
}

/* ─────────────────────────────────────────────
   BOOT
   ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // language: saved > browser > Spanish
  let l = null;
  try { l = localStorage.getItem('eb_lang'); } catch(e){}
  if (!l) l = (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
  setLang(l, false);

  $$('.lang__btn').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // gallery filters
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $$('.chip').forEach(x => { x.classList.remove('is-on'); x.setAttribute('aria-selected','false'); });
    c.classList.add('is-on'); c.setAttribute('aria-selected','true');
    renderGallery(c.dataset.filter);
  }));
  $('#grid').addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (card) lbShow(+card.dataset.i);
  });
  // reel photos open the lightbox too — reset the filter so prev/next walks everything
  $('.reel').addEventListener('click', e => {
    const c = e.target.closest('.reel__c');
    if (!c) return;
    currentFilter = 'all';
    $$('.chip').forEach(x => {
      const on = x.dataset.filter === 'all';
      x.classList.toggle('is-on', on);
      x.setAttribute('aria-selected', String(on));
    });
    renderGallery('all');
    lbShow(GALLERY.findIndex(it => it.f === c.dataset.f));
  });

  // lightbox
  $('#lbX').addEventListener('click', lbClose);
  $('#lbP').addEventListener('click', () => lbStep(-1));
  $('#lbN').addEventListener('click', () => lbStep(1));
  $('#lb').addEventListener('click', e => { if (e.target.id === 'lb') lbClose(); });
  document.addEventListener('keydown', e => {
    if ($('#lb').hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbStep(-1);
    if (e.key === 'ArrowRight') lbStep(1);
  });

  // wizard — option buttons
  $$('.opts').forEach(group => {
    const field = group.dataset.field;
    group.addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b) return;
      $$('.opt', group).forEach(x => x.classList.remove('is-on'));
      b.classList.add('is-on');
      data[field] = b.dataset.val;
      persist(); buildMessage();
      // one tap moves you forward — the single biggest completion win
      if (['occasion','size','flavor'].includes(field)) setTimeout(() => showStep(step+1), 220);
    });
  });

  // wizard — text fields
  const bindField = (sel, key) => {
    const el = $(sel); if (!el) return;
    el.value = data[key] || '';
    el.addEventListener('input', () => { data[key] = el.value; persist(); buildMessage(); });
  };
  bindField('#when','date'); bindField('#theme','theme'); bindField('#who','name');

  // min date = today, and rush warning
  const when = $('#when');
  const today = new Date();
  when.min = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  when.addEventListener('change', () => { $('#rush').hidden = !(data.date && daysOut(data.date) <= 2); });

  // restore previously chosen options (match on dataset, not a CSS string —
  // the values contain spaces, slashes and en-dashes)
  $$('.opts').forEach(group => {
    const v = data[group.dataset.field];
    if (!v) return;
    $$('.opt', group).forEach(b => b.classList.toggle('is-on', b.dataset.val === v));
  });
  $('#rush').hidden = !(data.date && daysOut(data.date) <= 2);

  $('#next').addEventListener('click', () => { if (validate()) showStep(step+1); });
  $('#back').addEventListener('click', () => showStep(step-1));
  $('#wiz').addEventListener('submit', e => e.preventDefault());
  $('#wiz').addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA'){ e.preventDefault(); if (validate()) showStep(step+1); }
  });

  $('#sendSms').addEventListener('click', postLead);
  $('#sendWa').addEventListener('click', postLead);
  $('#copyBtn').addEventListener('click', async () => {
    const msg = buildMessage();
    try { await navigator.clipboard.writeText(msg); }
    catch(e){
      const ta = document.createElement('textarea');
      ta.value = msg; document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); }catch(_){}
      ta.remove();
    }
    const s = $('#copyBtn span'), old = s.textContent;
    s.textContent = t('_copied');
    setTimeout(() => { s.textContent = old; }, 1800);
  });

  showStep(1);

  // nav shadow + sticky bar reveal
  const nav = $('#nav'), bar = $('#bar'), order = $('#ordenar');
  const onScroll = () => {
    nav.classList.toggle('is-stuck', window.scrollY > 12);
    const r = order.getBoundingClientRect();
    const inOrder = r.top < window.innerHeight * 0.9 && r.bottom > window.innerHeight * 0.1;
    bar.classList.toggle('is-on', window.scrollY > 420 && !inOrder);
  };
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  $('#yr').textContent = new Date().getFullYear();
  setInterval(renderStatus, 60000);
});
