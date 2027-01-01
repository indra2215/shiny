const photos = window.surprisePhotos || [];
const nameBoard = window.doctorNameBoard || { file: 'dr-nameboard.jpg', title: 'DR. KATTA RAJYALAKSHMI REDDY', caption: 'Dental Surgeon' };
const photoSrc = window.photoSrc || (p => '/photos/' + encodeURIComponent(p.file));

const stops = [
  { slug: 'first-birthday', label: 'First Birthday', tagline: 'Where every little smile began', note: 'Tiny hands, confetti in the air, and a whole family falling in love with you from day one.', icon: '✿', template: 'thread-timeline' },
  { slug: 'little-years', label: 'Little Years & Fancy Dress', tagline: 'Cute, fearless, and full of drama', note: 'From your first fancy dress stage to giant phone calls and sunglasses swag — already unforgettable.', icon: '★', template: 'horizontal-line' },
  { slug: 'wild-and-sweet', label: 'Crazy & Sweet Moments', tagline: 'The giggles we still talk about', note: 'Early steering-wheel dreams, bunny edits, and everyday goofiness pinned together with love.', icon: '✦', template: 'pinboard' },
  { slug: 'golden-glow', label: 'Lights & Family', tagline: 'Warmth that feels like home', note: 'Diwali lamps, matching outfits with Dad, and Mom’s warmest smiles shining beside you.', icon: '✧', template: 'editorial' },
  { slug: 'now-and-always', label: 'Golden Hour & Today', tagline: 'Still the same heart, glowing brighter', note: 'Soft sunlight, loud laughter, and the kind of warmth that makes every ordinary day brighter.', icon: '☾', template: 'vertical-reel' },
  { slug: 'a-note', label: 'A Little Note', tagline: 'A few words just for you', note: 'For all the laughter, the crazy throwbacks, the fancy dress memories, and the little adventures only we understand — I’m so lucky to have you as my sister. Thank you for making life brighter just by being you.', icon: '♡', template: 'note' },
  { slug: 'dr-rajyalakshmi', label: 'Dr. Katta Rajyalakshmi', tagline: 'Happy Birthday, Doctor', note: 'From a little girl with the brightest smile to the doctor who protects and heals smiles every single day.', icon: '🦷', template: 'doctor' },
  { slug: 'make-a-wish', label: 'Make a Wish', tagline: 'One last sweet surprise', note: 'A special tooth-shaped birthday cake made just for Dr. Katta Rajyalakshmi Reddy. Close your eyes and make a wish!', icon: '♧', template: 'cake' }
];

const root = document.getElementById('app');

function esc(str) {
  const el = document.createElement('span');
  el.textContent = str || '';
  return el.innerHTML;
}

function findPhoto(file) {
  return photos.find(p => p.file === file) || photos[0];
}

function photoFrame(photo, extraClass = '') {
  const orientClass = photo.orient === 'land' ? 'is-land'
    : photo.orient === 'wide' ? 'is-wide'
    : photo.orient === 'square' ? 'is-square'
    : 'is-port';
  const rotClass = photo.rot === 90 ? 'rot-cw' : photo.rot === -90 ? 'rot-ccw' : '';
  return `<div class="photo-frame ${orientClass} ${extraClass}">
    <img src="${photoSrc(photo)}" alt="${esc(photo.title + ' — ' + photo.caption)}" class="${rotClass}" loading="lazy" decoding="async">
  </div>`;
}

function pinnedCard(photo, extraCls = '', swayDelay = 0, showPin = true) {
  const idx = photos.indexOf(photo);
  return `<button type="button" class="pinned-polaroid ${extraCls}" style="--sway-delay:${swayDelay}s" data-lightbox="${idx}" aria-label="View ${esc(photo.title)}">
    ${showPin ? '<span class="clothespin" aria-hidden="true"></span>' : ''}
    ${photoFrame(photo)}
    <div class="polaroid-copy">
      <strong>${esc(photo.title)}</strong>
      <p>${esc(photo.caption)}</p>
    </div>
  </button>`;
}

function header(currentStop) {
  return `<header>
    <a class="brand" href="/" data-nav><span class="brand-icon">✿</span><span>A Little Surprise</span></a>
    <nav class="header-links" aria-label="Journey links">
      <a href="/first-birthday" data-nav class="${currentStop?.slug === 'first-birthday' ? 'is-current' : ''}">1st Birthday</a>
      <a href="/little-years" data-nav class="${currentStop?.slug === 'little-years' ? 'is-current' : ''}">Fancy Dress</a>
      <a href="/golden-glow" data-nav class="${currentStop?.slug === 'golden-glow' ? 'is-current' : ''}">Family</a>
      <a href="/dr-rajyalakshmi" data-nav class="${currentStop?.slug === 'dr-rajyalakshmi' ? 'is-current' : ''}">Dr. Shiny</a>
    </nav>
  </header>`;
}

function journeyTrail() {
  // Don't expose cake shortcut at the start — let her journey naturally to it!
  const visibleStops = stops.filter(s => s.slug !== 'make-a-wish');
  return `<section class="chapters">
    <div class="section-heading">
      <div>
        <div class="eyebrow">FOLLOW THE THREAD</div>
        <h2>Little stops, made for you</h2>
      </div>
      <span class="section-caption">Start at your first birthday and discover the surprise at the end</span>
    </div>
    <div class="thread-grid">
      ${visibleStops.map(s => `<a data-nav href="/${s.slug}" class="chapter-card trail-card">
        <span class="card-icon">${s.icon}</span>
        <span class="card-copy">
          <small>${esc(s.tagline)}</small>
          <strong>${esc(s.label)}</strong>
        </span>
        <span class="arrow">→</span>
      </a>`).join('')}
    </div>
  </section>`;
}

function heroStaticCards() {
  const featured = [
    { p: findPhoto('H-shiny-1+birthday.jpeg'), label: 'first birthday', cls: 'p1' },
    { p: findPhoto('V-shiny+fancy dress.jpeg'), label: 'fancy dress star', cls: 'p2' },
    { p: findPhoto('WhatsApp Image 2027-01-01 at 21.37.17.jpeg'), label: 'golden hour', cls: 'p3' }
  ];
  return `<div class="hero-thread-wrap" aria-label="Featured memories">
    <svg class="hero-string" viewBox="0 0 600 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-10,18 Q150,76 300,40 T610,22" fill="none" stroke="#c7b69b" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="95" cy="48" r="5" fill="#ffd98a" class="bulb"/>
      <circle cx="245" cy="52" r="5" fill="#ffe6a8" class="bulb b-delay"/>
      <circle cx="385" cy="34" r="5" fill="#ffd98a" class="bulb"/>
      <circle cx="515" cy="24" r="5" fill="#ffe6a8" class="bulb b-delay"/>
    </svg>
    <div class="hero-hang-row">
      ${featured.map(f => {
        const idx = photos.indexOf(f.p);
        return `<button type="button" class="hero-hung-card static-card ${f.cls}" data-lightbox="${idx}" aria-label="Open ${esc(f.p.title)}">
          <span class="clothespin" aria-hidden="true"></span>
          ${photoFrame(f.p)}
          <span>${esc(f.label)}</span>
        </button>`;
      }).join('')}
    </div>
  </div>`;
}

function doctorSpotlight() {
  const dr1 = findPhoto('dr.jpeg');
  const dr2 = findPhoto('dr-2.jpeg');
  return `<section class="home-dr-spotlight">
    <div class="eyebrow">A PROUD JOURNEY · HAPPY BIRTHDAY, DOCTOR</div>
    <h2>Dr. Katta Rajyalakshmi Reddy</h2>
    <div class="spotlight-grid">
      <div class="spotlight-board">
        <img src="${photoSrc(nameBoard)}" alt="${esc(nameBoard.title + ' — ' + nameBoard.caption)}" class="nameboard-img">
      </div>
      <div class="spotlight-photos">
        <button type="button" class="doctor-photo-card" data-lightbox="${photos.indexOf(dr1)}" aria-label="View ${esc(dr1.title)}">
          ${photoFrame(dr1)}
          <div class="polaroid-copy"><strong>${esc(dr1.title)}</strong></div>
        </button>
        <button type="button" class="doctor-photo-card" data-lightbox="${photos.indexOf(dr2)}" aria-label="View ${esc(dr2.title)}">
          ${photoFrame(dr2)}
          <div class="polaroid-copy"><strong>${esc(dr2.title)}</strong></div>
        </button>
      </div>
    </div>
    <p class="spotlight-note">From your very first birthday smile to healing smiles every single day — thank you for your hard work, patience, and gentle heart.</p>
    <a class="secondary-link" data-nav href="/dr-rajyalakshmi">Open Doctor Tribute Page →</a>
  </section>`;
}

function home() {
  return `<main>
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow"><span class="line"></span> JANUARY 2 · FOR DR. KATTA RAJYALAKSHMI</div>
        <h1>A little birthday<br><i>surprise</i> for you</h1>
        <p>Every smile from your very first birthday to the proud doctor you are today, tied gently along one thread. Start from the beginning and follow every stop.</p>
        <div class="hero-actions">
          <a class="primary" data-nav href="/first-birthday">Begin at 1st Birthday <span>→</span></a>
        </div>
        <div class="hand-note">With love, always <span>♡</span></div>
      </div>
      ${heroStaticCards()}
    </section>
    ${journeyTrail()}
    ${doctorSpotlight()}
  </main>`;
}

/* Template 1: STATIC Thread Timeline (/first-birthday) */
function threadTimelineTemplate(items) {
  return `<div class="timeline-thread">
    <div class="thread-spine" aria-hidden="true"></div>
    ${items.map((p, i) => {
      const side = i % 2 === 0 ? 'is-left' : 'is-right';
      return `<article class="timeline-node ${side}">
        <span class="thread-bead" aria-hidden="true"></span>
        <span class="thread-branch" aria-hidden="true"></span>
        ${pinnedCard(p, 'timeline-card is-static', 0, false)}
      </article>`;
    }).join('')}
  </div>`;
}

/* Template 2: HORIZONTAL ROLLING Clothesline (/little-years) */
function horizontalLineTemplate(items) {
  const doubled = [...items, ...items];
  return `<div class="marquee-shell horizontal-shell">
    <div class="clothesline-rope" aria-hidden="true">
      <span class="rope-bulb"></span><span class="rope-bulb"></span><span class="rope-bulb"></span>
      <span class="rope-bulb"></span><span class="rope-bulb"></span><span class="rope-bulb"></span>
    </div>
    <div class="marquee-track track-left">
      ${doubled.map((p, i) => pinnedCard(p, 'marquee-card', (i % 5) * -0.9, true)).join('')}
    </div>
    <p class="roll-hint">Hover to pause · tap any photo to open it big</p>
  </div>`;
}

/* Template 3: STATIC Masking-Tape Pinboard Collage (/wild-and-sweet) */
function pinboardTemplate(items) {
  const tilts = [-3.2, 2.6, -1.8, 3.1, -2.4, 2.1];
  return `<div class="pinboard-grid">
    ${items.map((p, i) => {
      const idx = photos.indexOf(p);
      return `<button type="button" class="pinboard-card" style="--tilt:${tilts[i % tilts.length]}deg" data-lightbox="${idx}" aria-label="View ${esc(p.title)}">
        <span class="mask-tape" aria-hidden="true"></span>
        ${photoFrame(p)}
        <div class="polaroid-copy">
          <strong>${esc(p.title)}</strong>
          <p>${esc(p.caption)}</p>
        </div>
      </button>`;
    }).join('')}
  </div>
  <p class="roll-hint">Pinned gently on the board · tap any frame to zoom in</p>`;
}

/* Template 4: STATIC Asymmetric Magazine Editorial Grid (/golden-glow) */
function editorialTemplate(items) {
  const [heroItem, ...rest] = items;
  return `<div class="editorial-grid">
    <button type="button" class="editorial-hero" data-lightbox="${photos.indexOf(heroItem)}" aria-label="View ${esc(heroItem.title)}">
      ${photoFrame(heroItem, 'editorial-hero-frame')}
      <div class="editorial-copy">
        <span class="ed-tag">✦ FEATURED MOMENT</span>
        <h3>${esc(heroItem.title)}</h3>
        <p>${esc(heroItem.caption)}</p>
      </div>
    </button>
    <div class="editorial-side">
      ${rest.map(p => `<button type="button" class="editorial-tile" data-lightbox="${photos.indexOf(p)}" aria-label="View ${esc(p.title)}">
        ${photoFrame(p)}
        <div class="polaroid-copy">
          <strong>${esc(p.title)}</strong>
          <p>${esc(p.caption)}</p>
        </div>
      </button>`).join('')}
    </div>
  </div>`;
}

/* Template 5: DUAL VERTICAL ROLLING Memory Reels (/now-and-always) */
function verticalReelTemplate(items) {
  const colA = items.filter((_, i) => i % 2 === 0);
  const colB = items.filter((_, i) => i % 2 === 1);
  const renderCol = (list, dir) => `<div class="reel-col">
    <div class="reel-spine" aria-hidden="true"></div>
    <div class="reel-track ${dir}">
      ${[...list, ...list].map((p, i) => pinnedCard(p, 'reel-card', (i % 4) * -0.8, true)).join('')}
    </div>
  </div>`;
  return `<div class="reel-stage">
    ${renderCol(colA, 'roll-up')}
    ${renderCol(colB, 'roll-down')}
  </div>
  <p class="roll-hint">Two gentle reels rolling past · hover to pause &amp; tap any photo</p>`;
}

/* Template 6: DR. KATTA RAJYALAKSHMI REDDY Tribute Page (/dr-rajyalakshmi) */
function doctorTemplate(items) {
  return `<div class="doctor-tribute">
    <div class="nameboard-frame">
      <img src="${photoSrc(nameBoard)}" alt="${esc(nameBoard.title + ' — ' + nameBoard.caption)}" class="nameboard-img">
    </div>

    <div class="doctor-appreciation">
      <div class="eyebrow">HAPPY BIRTHDAY, DOCTOR ✦</div>
      <h2>To the one who heals every smile</h2>
      <p>Happy Birthday, <strong>Dr. Katta Rajyalakshmi Reddy</strong>! Watching you grow from a mischievous little kid into a compassionate dental doctor fills our entire family with pride.</p>
      <p>Thank you for every late night of studying, every long day on your feet, your endless patience with every patient, your steady hands, and the gentle kindness you bring into every clinic and camp. You don’t just treat teeth — you give people confidence and comfort.</p>
      <div class="doctor-pillars">
        <span>✦ Hard Work</span>
        <span>♡ Patience</span>
        <span>✧ Gentle Care</span>
        <span>🦷 Brighter Smiles</span>
      </div>
    </div>

    <div class="doctor-gallery">
      ${items.map(p => `<button type="button" class="doctor-photo-card" data-lightbox="${photos.indexOf(p)}" aria-label="View ${esc(p.title)}">
        ${photoFrame(p)}
        <div class="polaroid-copy">
          <strong>${esc(p.title)}</strong>
          <p>${esc(p.caption)}</p>
        </div>
      </button>`).join('')}
    </div>
  </div>`;
}

/* Template 7: DENTAL / TOOTH-SHAPED 3D Birthday Cake (/make-a-wish) */
function cake() {
  return `<div class="cake-stage-wrap">
    <div class="sound-row">
      <button type="button" class="sound-toggle" id="soundToggle" aria-pressed="true">🔊 Cake Music: On</button>
      <button type="button" class="replay-btn" id="replayCake" hidden>↻ Celebrate Again</button>
    </div>

    <div class="cake-stage" id="cakeStage">
      <div class="cake-aura"></div>
      <div class="dental-cake-3d" id="cake3d" role="button" tabindex="0" aria-label="Blow out the candles and cut the tooth-shaped birthday cake">
        <!-- Gold & Porcelain Pedestal -->
        <div class="cake-stand">
          <div class="stand-base"></div>
          <div class="stand-stem"></div>
          <div class="stand-plate"></div>
        </div>

        <!-- 3D Tooth-Shaped Layered Cake -->
        <div class="tooth-cake-wrap">
          <svg class="tooth-cake-svg" viewBox="0 0 320 260" aria-hidden="true">
            <defs>
              <linearGradient id="enamelFront" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="48%" stop-color="#fdf4ee"/>
                <stop offset="82%" stop-color="#ebd5cc"/>
                <stop offset="100%" stop-color="#d2b1a8"/>
              </linearGradient>
              <linearGradient id="enamelSide" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#f2dfd8"/>
                <stop offset="100%" stop-color="#b99087"/>
              </linearGradient>
              <linearGradient id="dripRose" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#cc5e52"/>
                <stop offset="100%" stop-color="#722525"/>
              </linearGradient>
              <linearGradient id="spongeRed" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#6d1f24"/>
                <stop offset="100%" stop-color="#a83b41"/>
              </linearGradient>
              <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="b"/>
                <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>

            <!-- Ground shadow on plate -->
            <ellipse cx="160" cy="236" rx="88" ry="12" fill="rgba(85,25,25,0.22)"/>

            <!-- Back 3D extrusion depth of the tooth -->
            <path d="M98 76 C68 78 58 118 72 154 C80 175 88 228 114 232 C132 234 142 198 160 198 C178 198 188 234 206 232 C232 228 240 175 248 154 C262 118 252 78 222 76 C198 74 182 86 160 86 C138 86 122 74 98 76 Z"
                  fill="url(#enamelSide)" transform="translate(8, 6)"/>

            <!-- Main Glossy 3D Tooth Body -->
            <path d="M98 76 C68 78 58 118 72 154 C80 175 88 228 114 232 C132 234 142 198 160 198 C178 198 188 234 206 232 C232 228 240 175 248 154 C262 118 252 78 222 76 C198 74 182 86 160 86 C138 86 122 74 98 76 Z"
                  fill="url(#enamelFront)" stroke="#d9b6ab" stroke-width="2.5"/>

            <!-- Burgundy & Rose-Gold Frosting Crown Drip -->
            <path d="M74 106 C80 86 92 77 104 76 C126 75 138 86 160 86 C182 86 194 75 216 76 C228 77 240 86 246 106 C242 122 230 120 226 112 C220 126 206 138 198 116 C190 130 174 128 168 115 C160 134 144 134 138 114 C128 128 114 122 108 112 C100 128 84 124 74 106 Z"
                  fill="url(#dripRose)"/>

            <!-- Glossy Enamel Highlight -->
            <path d="M88 124 C84 140 90 158 96 172" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.72"/>
            <circle cx="98" cy="186" r="4" fill="#ffffff" opacity="0.72"/>

            <!-- Cute Happy Doctor-Tooth Face -->
            <g class="tooth-face">
              <circle cx="132" cy="150" r="5" fill="#551919"/>
              <circle cx="133.5" cy="148.5" r="1.6" fill="#fff"/>
              <circle cx="188" cy="150" r="5" fill="#551919"/>
              <circle cx="189.5" cy="148.5" r="1.6" fill="#fff"/>
              <ellipse cx="118" cy="160" rx="8" ry="4.5" fill="#f3a6a0" opacity="0.65"/>
              <ellipse cx="202" cy="160" rx="8" ry="4.5" fill="#f3a6a0" opacity="0.65"/>
              <path d="M144 162 Q160 178 176 162" fill="none" stroke="#722525" stroke-width="3.5" stroke-linecap="round"/>
            </g>

            <!-- Tiny Gold Pearls & Sparkles -->
            <g fill="#e2b774">
              <circle cx="110" cy="88" r="3.2"/>
              <circle cx="160" cy="96" r="3.5"/>
              <circle cx="212" cy="88" r="3.2"/>
              <path d="M254 88 L257 96 L265 99 L257 102 L254 110 L251 102 L243 99 L251 96 Z"/>
              <path d="M62 96 L64 102 L70 104 L64 106 L62 112 L60 106 L54 104 L60 102 Z"/>
            </g>

            <!-- Internal Sliced Cavity (revealed when cut) -->
            <g class="svg-cavity">
              <path d="M168 88 L216 92 L212 192 Q192 200 176 186 Z" fill="url(#spongeRed)" stroke="#551919" stroke-width="1.5"/>
              <path d="M170 120 L215 123" stroke="#fff4e8" stroke-width="8"/>
              <path d="M172 152 L214 155" stroke="#fff4e8" stroke-width="8"/>
              <path d="M174 180 L212 183" stroke="#fbebe8" stroke-width="5"/>
            </g>

            <!-- 3 Candles on top of the Tooth Crown -->
            <g class="svg-candles">
              <!-- Left candle -->
              <rect x="116" y="42" width="11" height="38" rx="4" fill="#df8982" stroke="#722525" stroke-width="1"/>
              <line x1="116" y1="53" x2="127" y2="49" stroke="#fff7ec" stroke-width="3"/>
              <line x1="116" y1="67" x2="127" y2="63" stroke="#fff7ec" stroke-width="3"/>
              <!-- Center tall gold/burgundy candle -->
              <rect x="154" y="30" width="12" height="54" rx="4" fill="#722525"/>
              <line x1="154" y1="44" x2="166" y2="39" stroke="#e2b774" stroke-width="3.5"/>
              <line x1="154" y1="60" x2="166" y2="55" stroke="#e2b774" stroke-width="3.5"/>
              <!-- Right candle -->
              <rect x="193" y="42" width="11" height="38" rx="4" fill="#df8982" stroke="#722525" stroke-width="1"/>
              <line x1="193" y1="53" x2="204" y2="49" stroke="#fff7ec" stroke-width="3"/>
              <line x1="193" y1="67" x2="204" y2="63" stroke="#fff7ec" stroke-width="3"/>
            </g>

            <!-- Flickering Flames -->
            <g class="svg-flames" filter="url(#softGlow)">
              <path class="s-flame f1" d="M121.5 38 Q112 29 121.5 14 Q131 29 121.5 38 Z" fill="#ffb84d"/>
              <path class="s-flame f2" d="M160 26 Q149 16 160 0 Q171 16 160 26 Z" fill="#ffd966"/>
              <path class="s-flame f3" d="M198.5 38 Q189 29 198.5 14 Q208 29 198.5 38 Z" fill="#ffb84d"/>
            </g>

            <!-- Smoke wisps after blow -->
            <g class="svg-smoke">
              <circle class="sm sm1" cx="121" cy="30" r="5" fill="#9c908b"/>
              <circle class="sm sm2" cx="160" cy="18" r="6" fill="#9c908b"/>
              <circle class="sm sm3" cx="199" cy="30" r="5" fill="#9c908b"/>
            </g>
          </svg>

          <!-- 3D Sliding Cake Slice -->
          <div class="tooth-slice-3d" aria-hidden="true">
            <div class="slice-top"></div>
            <div class="slice-side">
              <span class="sl-frost"></span><span class="sl-sponge"></span>
              <span class="sl-cream"></span><span class="sl-sponge"></span>
              <span class="sl-cream"></span><span class="sl-sponge"></span>
            </div>
            <div class="slice-back"></div>
            <div class="slice-berry"></div>
          </div>

          <!-- 3D Gleaming Knife -->
          <div class="knife-3d" aria-hidden="true">
            <div class="knife-blade"></div><div class="knife-bolster"></div><div class="knife-handle"></div>
          </div>
        </div>
      </div>
      <div class="sparkle-burst" id="sparkleBurst" aria-hidden="true"></div>
    </div>

    <div class="cake-cta-row">
      <button type="button" class="primary cake-trigger" id="cutCake">Blow Candles &amp; Cut the Cake ✨</button>
    </div>
    <p id="cakeHint">Tap the tooth cake or button above to make your wish</p>

    <div id="celebrate" class="celebrate-card" hidden>
      <div class="celebrate-badge">🦷 Happy Birthday, Doctor</div>
      <h2>Dr. Katta Rajyalakshmi Reddy</h2>
      <p>May your year be sweet, joyful, and as bright as every smile you care for. We are so proud of you!</p>
    </div>
  </div>`;
}

function pageView(s) {
  const idx = stops.indexOf(s);
  const prev = stops[idx - 1];
  const next = stops[idx + 1];
  const items = photos.filter(p => p.route === s.slug);

  let body = '';
  if (s.template === 'thread-timeline') body = threadTimelineTemplate(items);
  else if (s.template === 'horizontal-line') body = horizontalLineTemplate(items);
  else if (s.template === 'pinboard') body = pinboardTemplate(items);
  else if (s.template === 'editorial') body = editorialTemplate(items);
  else if (s.template === 'vertical-reel') body = verticalReelTemplate(items);
  else if (s.template === 'note') body = `<div class="letter">Dear Shiny,<p>${s.note}</p><div class="hand-note">With all my love, Indra ♡</div></div>`;
  else if (s.template === 'doctor') body = doctorTemplate(items);
  else if (s.template === 'cake') body = `<div class="counter"><div class="eyebrow">NEXT JANUARY 2</div><div id="clock"></div></div>${cake()}`;

  return `<main class="inner">
    <div class="chapter-topbar">
      <a class="back" href="/" data-nav>← Back home</a>
      <span class="chapter-counter">✦ ${esc(s.tagline)}</span>
    </div>
    <section class="chapter-page is-wide-page">
      <div class="eyebrow">A LITTLE SURPRISE</div>
      <h1>${esc(s.label)}</h1>
      <p class="intro">${s.template === 'note' ? 'Some words from the heart.' : s.note}</p>
      ${body}
      <div class="page-nav">
        ${prev ? `<a class="ghost-btn" href="/${prev.slug}" data-nav>← ${esc(prev.label)}</a>` : ''}
        ${next ? `<a class="primary" href="/${next.slug}" data-nav>Next: ${esc(next.label)} →</a>` : `<a class="primary" href="/" data-nav>Start again from the top →</a>`}
      </div>
    </section>
  </main>`;
}

// ===================================================
// Lightbox (click any photo to inspect full size)
// ===================================================
let lightboxIndex = -1;

function ensureLightbox() {
  let lb = document.getElementById('lightbox');
  if (lb) return lb;
  lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.className = 'lightbox';
  lb.hidden = true;
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Photo viewer');
  lb.innerHTML = `<div class="lightbox-card">
    <button type="button" class="lb-close" aria-label="Close photo">×</button>
    <button type="button" class="lb-nav lb-prev" aria-label="Previous photo">‹</button>
    <div class="lb-stage" id="lbStage"></div>
    <button type="button" class="lb-nav lb-next" aria-label="Next photo">›</button>
    <div class="lb-meta">
      <span class="lb-count">✦ A LITTLE MEMORY ✦</span>
      <h3 id="lbTitle"></h3>
      <p id="lbCaption"></p>
    </div>
  </div>`;
  document.body.appendChild(lb);
  lb.addEventListener('click', e => {
    if (e.target === lb || e.target.closest('.lb-close')) closeLightbox();
    if (e.target.closest('.lb-prev')) stepLightbox(-1);
    if (e.target.closest('.lb-next')) stepLightbox(1);
  });
  return lb;
}

function openLightbox(index) {
  if (index < 0 || index >= photos.length) return;
  lightboxIndex = index;
  const lb = ensureLightbox();
  const p = photos[index];
  const stage = lb.querySelector('#lbStage');
  const orientClass = p.orient === 'land' ? 'is-land' : p.orient === 'wide' ? 'is-wide' : p.orient === 'square' ? 'is-square' : 'is-port';
  const rotClass = p.rot === 90 ? 'rot-cw' : p.rot === -90 ? 'rot-ccw' : '';
  stage.innerHTML = `<div class="photo-frame lb-frame ${orientClass}">
    <img src="${photoSrc(p)}" alt="${esc(p.title)}" class="${rotClass}">
  </div>`;
  lb.querySelector('#lbTitle').textContent = p.title;
  lb.querySelector('#lbCaption').textContent = p.caption;
  lb.hidden = false;
  document.body.classList.add('no-scroll');
}

function stepLightbox(delta) {
  if (lightboxIndex < 0) return;
  openLightbox((lightboxIndex + delta + photos.length) % photos.length);
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.hidden = true;
  lightboxIndex = -1;
  document.body.classList.remove('no-scroll');
}

// ===================================================
// Web Audio API: Emotional Felt-Piano & Strings Soundtrack
// (Stops completely on /make-a-wish so only Cake Music plays)
// ===================================================
let soundEnabled = true;
let audioCtx = null;
let masterGain = null;
let reverbInput = null;
let songLoopTimer = null;
let songPlaying = false;
let songStep = 0;
let cakeTimers = [];
let melodyNodes = [];

function isCakePage() {
  return location.pathname.replace(/^\/|\/$/g, '') === 'make-a-wish';
}

function getAudioCtx() {
  if (!soundEnabled) return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!audioCtx) {
    audioCtx = new AC();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.85;
    masterGain.connect(audioCtx.destination);

    // Warm hall-style stereo echo/reverb bus for emotional bloom
    const delayL = audioCtx.createDelay(1.0);
    const delayR = audioCtx.createDelay(1.0);
    delayL.delayTime.value = 0.28;
    delayR.delayTime.value = 0.41;
    const fbL = audioCtx.createGain();
    const fbR = audioCtx.createGain();
    fbL.gain.value = 0.34;
    fbR.gain.value = 0.3;
    const wetFilter = audioCtx.createBiquadFilter();
    wetFilter.type = 'lowpass';
    wetFilter.frequency.value = 1850;
    const wetGain = audioCtx.createGain();
    wetGain.gain.value = 0.42;

    reverbInput = audioCtx.createGain();
    reverbInput.gain.value = 1;
    reverbInput.connect(wetFilter);
    wetFilter.connect(delayL);
    wetFilter.connect(delayR);
    delayL.connect(fbL);
    fbL.connect(delayR);
    delayR.connect(fbR);
    fbR.connect(delayL);
    delayL.connect(wetGain);
    delayR.connect(wetGain);
    wetGain.connect(masterGain);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

// Sentimental cinematic progression: Dmaj7 -> Bm7 -> Gmaj7 -> A6sus4 (68 BPM feel)
const emotionalMeasures = [
  {
    bass: 146.83, // D3
    pad: [293.66, 369.99, 440.00, 554.37], // D4 F#4 A4 C#5
    arp: [293.66, 440.00, 554.37, 440.00],
    melody: [
      { step: 0, f: 587.33, d: 2.2 }, // D5
      { step: 2, f: 659.25, d: 1.8 }  // E5
    ]
  },
  {
    bass: 123.47, // B2
    pad: [246.94, 293.66, 369.99, 440.00], // B3 D4 F#4 A4
    arp: [246.94, 369.99, 440.00, 369.99],
    melody: [
      { step: 0, f: 739.99, d: 2.6 }, // F#5
      { step: 3, f: 587.33, d: 1.6 }  // D5
    ]
  },
  {
    bass: 98.00, // G2
    pad: [196.00, 293.66, 369.99, 493.88], // G3 D4 F#4 B4
    arp: [196.00, 293.66, 369.99, 293.66],
    melody: [
      { step: 0, f: 659.25, d: 1.9 }, // E5
      { step: 2, f: 587.33, d: 1.4 }, // D5
      { step: 3, f: 554.37, d: 1.5 }  // C#5
    ]
  },
  {
    bass: 110.00, // A2
    pad: [220.00, 293.66, 329.63, 440.00], // A3 D4 E4 A4
    arp: [220.00, 329.63, 440.00, 329.63],
    melody: [
      { step: 0, f: 587.33, d: 2.1 }, // D5
      { step: 2, f: 554.37, d: 2.6 }  // C#5
    ]
  },
  // Second phrase rises tenderly
  {
    bass: 146.83, // D3
    pad: [293.66, 369.99, 440.00, 554.37],
    arp: [293.66, 440.00, 587.33, 440.00],
    melody: [
      { step: 0, f: 880.00, d: 2.4 }, // A5 (heart-tugging high note)
      { step: 2, f: 739.99, d: 1.8 }  // F#5
    ]
  },
  {
    bass: 123.47, // B2
    pad: [246.94, 293.66, 369.99, 493.88],
    arp: [246.94, 369.99, 493.88, 369.99],
    melody: [
      { step: 0, f: 659.25, d: 2.0 }, // E5
      { step: 2, f: 587.33, d: 2.2 }  // D5
    ]
  },
  {
    bass: 98.00, // G2
    pad: [196.00, 246.94, 329.63, 392.00],
    arp: [196.00, 293.66, 392.00, 493.88],
    melody: [
      { step: 0, f: 493.88, d: 1.7 }, // B4
      { step: 2, f: 587.33, d: 2.4 }  // D5
    ]
  },
  {
    bass: 110.00, // A2
    pad: [220.00, 277.18, 329.63, 440.00],
    arp: [220.00, 329.63, 440.00, 554.37],
    melody: [
      { step: 0, f: 659.25, d: 1.8 }, // E5
      { step: 2, f: 554.37, d: 2.8 }  // C#5 resolves softly to D5
    ]
  }
];

function playFeltPiano(freq, dur, vol, offset = 0) {
  const ctx = getAudioCtx();
  if (!ctx || isCakePage()) return;
  const t = ctx.currentTime + offset;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'triangle';
  osc2.type = 'sine';
  osc1.frequency.setValueAtTime(freq, t);
  osc2.frequency.setValueAtTime(freq * 2, t);

  const hGain = ctx.createGain();
  hGain.gain.value = 0.22;

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1600, t);
  filter.frequency.exponentialRampToValueAtTime(520, t + dur);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.025);
  gain.gain.exponentialRampToValueAtTime(vol * 0.42, t + Math.min(0.45, dur * 0.45));
  gain.gain.exponentialRampToValueAtTime(0.0004, t + dur);

  osc1.connect(filter);
  osc2.connect(hGain).connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  if (reverbInput) gain.connect(reverbInput);

  osc1.start(t);
  osc2.start(t);
  osc1.stop(t + dur + 0.08);
  osc2.stop(t + dur + 0.08);
}

function playWarmString(freq, dur, vol, offset = 0) {
  const ctx = getAudioCtx();
  if (!ctx || isCakePage()) return;
  const t = ctx.currentTime + offset;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'sawtooth';
  osc2.type = 'triangle';
  osc1.frequency.setValueAtTime(freq, t);
  osc2.frequency.setValueAtTime(freq * 1.003, t); // gentle string chorus detune

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(420, t);
  filter.frequency.linearRampToValueAtTime(920, t + dur * 0.45);
  filter.frequency.linearRampToValueAtTime(380, t + dur);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(vol, t + dur * 0.3);
  gain.gain.linearRampToValueAtTime(vol * 0.72, t + dur * 0.75);
  gain.gain.exponentialRampToValueAtTime(0.0003, t + dur);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  if (reverbInput) gain.connect(reverbInput);

  osc1.start(t);
  osc2.start(t);
  osc1.stop(t + dur + 0.12);
  osc2.stop(t + dur + 0.12);
}

function tickSong() {
  if (!songPlaying || !soundEnabled || isCakePage()) {
    stopAmbientSong();
    return;
  }
  const ctx = getAudioCtx();
  if (!ctx) return;

  const beatSec = 0.88; // slow, heartfelt ~68 BPM
  const measureIdx = Math.floor(songStep / 4) % emotionalMeasures.length;
  const subStep = songStep % 4;
  const m = emotionalMeasures[measureIdx];

  // Swelling warm strings + deep piano bass at the start of each bar
  if (subStep === 0) {
    playFeltPiano(m.bass, beatSec * 4.4, 0.085);
    m.pad.forEach((f, i) => playWarmString(f, beatSec * 4.6, 0.015, i * 0.08));
  }

  // Gentle broken felt-piano accompaniment
  playFeltPiano(m.arp[subStep], beatSec * 2.2, 0.042, 0.02);

  // Singing emotional lead melody
  m.melody.forEach(n => {
    if (n.step === subStep) {
      playFeltPiano(n.f, beatSec * n.d, 0.075, 0.04);
      playWarmString(n.f, beatSec * n.d * 0.95, 0.013, 0.06);
    }
  });

  songStep++;
}

function startAmbientSong() {
  if (!soundEnabled || songPlaying || isCakePage()) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  songPlaying = true;
  tickSong();
  songLoopTimer = setInterval(tickSong, 880);
  updateMusicPill();
}

function stopAmbientSong() {
  songPlaying = false;
  if (songLoopTimer) {
    clearInterval(songLoopTimer);
    songLoopTimer = null;
  }
  updateMusicPill();
}

function stopCakeMelody() {
  melodyNodes.forEach(n => { try { n.stop(); } catch (_) {} });
  melodyNodes = [];
}

function ensureMusicPill() {
  let pill = document.getElementById('musicPill');
  if (!pill) {
    pill = document.createElement('button');
    pill.id = 'musicPill';
    pill.type = 'button';
    pill.className = 'music-pill';
    pill.setAttribute('aria-label', 'Toggle emotional background music');
    pill.onclick = () => {
      if (songPlaying) {
        soundEnabled = false;
        stopAmbientSong();
      } else {
        soundEnabled = true;
        if (!isCakePage()) startAmbientSong();
      }
    };
    document.body.appendChild(pill);
  }
  pill.hidden = isCakePage();
  updateMusicPill();
}

function updateMusicPill() {
  const pill = document.getElementById('musicPill');
  if (!pill) return;
  pill.classList.toggle('is-playing', songPlaying);
  pill.textContent = songPlaying ? '♫ Playing · Pause' : '♪ Play Music';
}

// Start background song on scroll (never on cake page!)
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const scrolledUp = y < lastScrollY;
  lastScrollY = y;
  if (!isCakePage() && soundEnabled && !songPlaying && (scrolledUp || y > 24)) {
    startAmbientSong();
  }
}, { passive: true });

window.addEventListener('pointerdown', () => {
  if (!isCakePage() && soundEnabled && !songPlaying) startAmbientSong();
}, { once: true, passive: true });

function playBlowSound() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const dur = 0.65;
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.6;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1100, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(360, ctx.currentTime + dur);
  filter.Q.value = 1.4;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start();
}

function playSliceSound() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(1400, now);
  osc.frequency.exponentialRampToValueAtTime(320, now + 0.28);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.32);

  const shimmer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.22), ctx.sampleRate);
  const d = shimmer.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const n = ctx.createBufferSource();
  n.buffer = shimmer;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 3200;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.08, now);
  ng.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
  n.connect(hp).connect(ng).connect(ctx.destination);
  n.start(now);
}

function playPopSound() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(190, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.06);
  osc.frequency.exponentialRampToValueAtTime(95, now + 0.16);
  gain.gain.setValueAtTime(0.32, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

function playBirthdayMelody() {
  stopAmbientSong();
  stopCakeMelody();
  const ctx = getAudioCtx();
  if (!ctx) return;
  const beat = 0.36;
  const notes = [
    [392.00, 0.75], [392.00, 0.25], [440.00, 1.0], [392.00, 1.0], [523.25, 1.0], [493.88, 2.0],
    [392.00, 0.75], [392.00, 0.25], [440.00, 1.0], [392.00, 1.0], [587.33, 1.0], [523.25, 2.0],
    [392.00, 0.75], [392.00, 0.25], [783.99, 1.0], [659.25, 1.0], [523.25, 1.0], [493.88, 1.0], [440.00, 1.8],
    [698.46, 0.75], [698.46, 0.25], [659.25, 1.0], [523.25, 1.0], [587.33, 1.0], [523.25, 2.4]
  ];
  let t = ctx.currentTime + 0.05;
  notes.forEach(([freq, len]) => {
    const dur = len * beat;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t);
    osc2.frequency.setValueAtTime(freq * 2, t);
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.16;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.18, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + dur * 1.15);
    osc1.connect(gain);
    osc2.connect(overtoneGain).connect(gain);
    gain.connect(ctx.destination);
    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + dur * 1.2);
    osc2.stop(t + dur * 1.2);
    melodyNodes.push(osc1, osc2);
    t += dur;
  });
}

function clearCakeTimers() {
  cakeTimers.forEach(id => clearTimeout(id));
  cakeTimers = [];
}

function burstSparkles() {
  const host = document.getElementById('sparkleBurst');
  if (!host) return;
  host.innerHTML = '';
  const symbols = ['✦', '✧', '✨', '♡', '🦷'];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.className = 'burst-item';
    s.textContent = symbols[i % symbols.length];
    const angle = (Math.PI * 2 * i) / 18;
    const dist = 95 + Math.random() * 85;
    s.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    s.style.setProperty('--ty', `${Math.sin(angle) * dist - 20}px`);
    s.style.color = ['#722525', '#cc5e52', '#e2b774', '#df8982'][i % 4];
    s.style.animationDelay = `${Math.random() * 0.12}s`;
    host.appendChild(s);
  }
}

function setupCakeInteraction() {
  const cake3d = document.getElementById('cake3d');
  const stage = document.getElementById('cakeStage');
  const trigger = document.getElementById('cutCake');
  const replay = document.getElementById('replayCake');
  const hint = document.getElementById('cakeHint');
  const celebrate = document.getElementById('celebrate');
  const soundBtn = document.getElementById('soundToggle');
  if (!cake3d || !trigger) return;

  let busy = false;
  let done = false;

  const updateSoundBtn = () => {
    if (!soundBtn) return;
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    soundBtn.textContent = soundEnabled ? '🔊 Cake Music: On' : '🔇 Cake Music: Off';
  };
  updateSoundBtn();
  if (soundBtn) {
    soundBtn.onclick = () => {
      soundEnabled = !soundEnabled;
      updateSoundBtn();
      if (!soundEnabled) {
        stopAmbientSong();
        stopCakeMelody();
      } else {
        playPopSound();
      }
    };
  }

  if (stage) {
    stage.onmousemove = e => {
      if (busy) return;
      const r = stage.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
      const y = ((e.clientY - r.top) / r.height - 0.5) * -10;
      cake3d.style.setProperty('--rx', `${y}deg`);
      cake3d.style.setProperty('--ry', `${x}deg`);
    };
    stage.onmouseleave = () => {
      cake3d.style.setProperty('--rx', '0deg');
      cake3d.style.setProperty('--ry', '0deg');
    };
  }

  function startCelebration() {
    if (busy || done) return;
    busy = true;
    clearCakeTimers();
    stopAmbientSong(); // Guarantee background music is 100% stopped!
    trigger.disabled = true;
    trigger.textContent = 'Making a wish…';
    hint.textContent = 'Blowing out the candles…';

    cake3d.classList.add('phase-blow');
    playBlowSound();

    cakeTimers.push(setTimeout(() => {
      hint.textContent = 'Cutting the first slice…';
      cake3d.classList.add('phase-slice');
      playSliceSound();
    }, 850));

    cakeTimers.push(setTimeout(() => {
      cake3d.classList.add('phase-serve');
      burstSparkles();
      playPopSound();
      confetti();
      celebrate.hidden = false;
      hint.hidden = true;
      trigger.hidden = true;
      if (replay) replay.hidden = false;
      busy = false;
      done = true;
      cakeTimers.push(setTimeout(() => playBirthdayMelody(), 220));
    }, 1650));
  }

  function resetCelebration() {
    clearCakeTimers();
    stopCakeMelody();
    busy = false;
    done = false;
    cake3d.classList.remove('phase-blow', 'phase-slice', 'phase-serve');
    celebrate.hidden = true;
    hint.hidden = false;
    hint.textContent = 'Tap the tooth cake or button above to make your wish';
    trigger.hidden = false;
    trigger.disabled = false;
    trigger.textContent = 'Blow Candles & Cut the Cake ✨';
    if (replay) replay.hidden = true;
    const host = document.getElementById('sparkleBurst');
    if (host) host.innerHTML = '';
  }

  trigger.onclick = startCelebration;
  cake3d.onclick = startCelebration;
  cake3d.onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startCelebration();
    }
  };
  if (replay) replay.onclick = resetCelebration;
}

let timer;
function tick() {
  const el = document.getElementById('clock');
  if (!el) return;
  const now = new Date();
  let target = new Date(now.getFullYear(), 0, 2);
  if (now >= new Date(now.getFullYear(), 0, 3)) target = new Date(now.getFullYear() + 1, 0, 2);
  if (now >= target && now < new Date(target.getFullYear(), 0, 3)) {
    el.textContent = 'It’s your birthday today! 🎉';
    return;
  }
  let s = Math.max(0, Math.floor((target - now) / 1000));
  el.innerHTML = [['days', 86400], ['hours', 3600], ['minutes', 60], ['seconds', 1]].map(([label, unit]) => {
    const v = Math.floor(s / unit);
    s %= unit;
    return `<span><b>${String(v).padStart(2, '0')}</b><small>${label}</small></span>`;
  }).join('');
}

function render() {
  clearInterval(timer);
  clearCakeTimers();
  stopCakeMelody();
  if (isCakePage()) stopAmbientSong();

  const slug = location.pathname.replace(/^\/|\/$/g, '');
  const s = stops.find(x => x.slug === slug);
  root.innerHTML = header(s) + (s ? pageView(s) : home()) + `<footer>✧ &nbsp; Happy Birthday Dr. Katta Rajyalakshmi Reddy · January 2 &nbsp; ✧</footer>`;
  document.title = s ? `${s.label} · A Little Surprise` : 'For Dr. Katta Rajyalakshmi · A Little Surprise';
  ensureMusicPill();
  setupCakeInteraction();
  tick();
  timer = setInterval(tick, 1000);
}

function confetti() {
  const colors = ['#722525', '#cc5e52', '#e2b774', '#df8982', '#f7d894', '#fbebe8'];
  for (let i = 0; i < 95; i++) {
    const e = document.createElement('i');
    e.className = 'confetti';
    const fromLeft = i % 2 === 0;
    const isRibbon = i % 3 === 0;
    e.style.left = fromLeft ? `${Math.random() * 55}vw` : `${45 + Math.random() * 55}vw`;
    e.style.width = isRibbon ? '7px' : '11px';
    e.style.height = isRibbon ? '19px' : '11px';
    e.style.borderRadius = i % 5 === 0 ? '50%' : '2px';
    e.style.background = colors[i % colors.length];
    e.style.animationDuration = `${2.8 + Math.random() * 2}s`;
    e.style.animationDelay = `${Math.random() * 0.65}s`;
    document.body.append(e);
    setTimeout(() => e.remove(), 5600);
  }
}

document.addEventListener('click', e => {
  const nav = e.target.closest('a[data-nav]');
  if (nav && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    e.preventDefault();
    history.pushState({}, '', nav.href);
    render();
    scrollTo(0, 0);
    return;
  }
  const lbBtn = e.target.closest('[data-lightbox]');
  if (lbBtn) openLightbox(Number(lbBtn.dataset.lightbox));
});

document.addEventListener('keydown', e => {
  if (lightboxIndex < 0) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') stepLightbox(1);
  if (e.key === 'ArrowLeft') stepLightbox(-1);
});

addEventListener('popstate', render);
render();
