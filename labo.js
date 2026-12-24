'use strict';
/* Agrégatix : moteur du Labo (animations à manipuler). Les animations elles-mêmes sont dans labos.js.
   Une animation = { ch, titre, idee, ratio, vue, etat(), ctrl, poignees, dessine, lecture, missions, retenir, ecrit }.
   - vue(s) : [x0, x1, y0, y1] ; si y0 est absent, le repère est orthonormé et centré sur 0.
   - ctrl : curseurs { k, lib, min, max, pas, f }, choix { k, opts }, boutons { bouton, act }.
   - poignees(s) : points à déplacer au doigt { x, y, c, va(x, y) }.
   - missions : défis { t, ok(s) }, cochés dès que la condition est remplie, puis gardés dans etat.labo[id]. */

const COUL = { a: '#7c9cff', m: '#ffb454', b: '#4fd18b', f: '#ff6b6b', d: '#9aa1b9', t: '#eceef5', v: '#e88bd0', g: '#343950', fond: '#12141c' };
const LABOS = {};
const labo = (id, def) => { LABOS[id] = Object.assign({ id, ratio: 0.85 }, def); };
const borner = (x, a, b) => Math.max(a, Math.min(b, x));
const nb = (x, d = 2) => {                             // nombre à la française
  if (!isFinite(x)) return x > 0 ? '+∞' : x < 0 ? '−∞' : '?';
  const t = x.toFixed(d);
  return (Number(t) === 0 ? (0).toFixed(d) : t).replace('-', '−').replace('.', ',');
};
const pgcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };

/* ---------- Crayon : dessine en coordonnées mathématiques ---------- */
class Crayon {
  constructor(ctx, L, H, vue) {
    this.x = ctx; this.L = L; this.H = H; this.cadre(vue);
  }
  cadre([x0, x1, y0, y1], zone) {                      // zone : [gauche, haut, largeur, hauteur] en pixels
    const z = this.z = zone || [0, 0, this.L, this.H];
    if (y0 === undefined) { const d = (x1 - x0) * z[3] / z[2] / 2; y0 = -d; y1 = d; }
    Object.assign(this, { x0, x1, y0, y1 });
    this.X = x => z[0] + (x - x0) / (x1 - x0) * z[2];
    this.Y = y => z[1] + z[3] - (y - y0) / (y1 - y0) * z[3];
    this.iX = X => x0 + (X - z[0]) / z[2] * (x1 - x0);
    this.iY = Y => y0 + (z[1] + z[3] - Y) / z[3] * (y1 - y0);
  }
  style(c, e = 2, tirets, alpha = 1) {
    const k = this.x; k.strokeStyle = k.fillStyle = COUL[c] || c || COUL.t; k.lineWidth = e; k.globalAlpha = alpha;
    k.setLineDash(tirets ? [5, 5] : []); k.lineCap = k.lineJoin = 'round';
  }
  axes({ grille = true, pasX, pasY, noms = true } = {}) {
    const k = this.x, pas = d => { const p = 10 ** Math.floor(Math.log10(d / 5)); return [1, 2, 5, 10].map(m => m * p).find(m => d / m <= 8); };
    const px = pasX || pas(this.x1 - this.x0), py = pasY || pas(this.y1 - this.y0);
    k.font = '11px system-ui, sans-serif';
    const ax = borner(this.Y(0), this.z[1], this.z[1] + this.z[3]), ay = borner(this.X(0), this.z[0], this.z[0] + this.z[2]);
    for (let i = Math.ceil(this.x0 / px); i * px <= this.x1; i++) {
      const X = this.X(i * px);
      if (grille) { this.style('g', 1, false, .45); k.beginPath(); k.moveTo(X, this.z[1]); k.lineTo(X, this.z[1] + this.z[3]); k.stroke(); }
      if (noms && i) { this.style('d', 1, false, .8); k.textAlign = 'center'; k.fillText(nb(i * px, px < 1 ? (px < .1 ? 2 : 1) : 0), X, borner(ax + 14, 12, this.z[1] + this.z[3] - 4)); }
    }
    for (let i = Math.ceil(this.y0 / py); i * py <= this.y1; i++) {
      const Y = this.Y(i * py);
      if (grille) { this.style('g', 1, false, .45); k.beginPath(); k.moveTo(this.z[0], Y); k.lineTo(this.z[0] + this.z[2], Y); k.stroke(); }
      if (noms && i) { this.style('d', 1, false, .8); k.textAlign = 'left'; k.fillText(nb(i * py, py < 1 ? (py < .1 ? 2 : 1) : 0), borner(ay + 5, 2, this.z[0] + this.z[2] - 28), Y + 4); }
    }
    this.style('d', 1.2, false, .8);
    k.beginPath(); k.moveTo(this.z[0], this.Y(0)); k.lineTo(this.z[0] + this.z[2], this.Y(0)); k.moveTo(this.X(0), this.z[1]); k.lineTo(this.X(0), this.z[1] + this.z[3]); k.stroke();
    k.globalAlpha = 1;
  }
  chemin(pts) {
    const k = this.x; k.beginPath(); let leve = true;
    const m = 4 * (this.y1 - this.y0);
    for (const [x, y] of pts) {
      if (!isFinite(x) || !isFinite(y)) { leve = true; continue; }
      const Y = this.Y(borner(y, this.y0 - m, this.y1 + m));
      if (leve) k.moveTo(this.X(x), Y); else k.lineTo(this.X(x), Y); leve = false;
    }
  }
  ligne(pts, c, o = {}) { this.style(c, o.e || 2.4, o.tirets, o.alpha); this.chemin(pts); this.x.stroke(); this.x.globalAlpha = 1; }
  points(f, a = this.x0, b = this.x1, n = 320) { return Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; }); }
  courbe(f, c, o = {}) { this.ligne(this.points(f, o.de, o.a, o.n), c, o); }
  aire(f, g, a, b, c, alpha = .18) { this.style(c, 1, false, alpha); this.chemin(this.points(f, a, b).concat(this.points(g, a, b).reverse())); this.x.closePath(); this.x.fill(); this.x.globalAlpha = 1; }
  poly(pts, c, o = {}) {
    if (o.plein !== 0) { this.style(c, 1, false, o.plein || .18); this.chemin(pts); this.x.closePath(); this.x.fill(); }
    if (!o.sansBord) { this.style(c, o.e || 2, o.tirets); this.chemin(pts); this.x.closePath(); this.x.stroke(); }
    this.x.globalAlpha = 1;
  }
  seg(a, b, c, o = {}) { this.ligne([a, b], c, o); }
  droite(p, d, c, o = {}) {                            // sans passer par chemin(), qui borne les ordonnées et fausserait la pente
    const n = 3 * (this.x1 - this.x0 + this.y1 - this.y0) / (Math.hypot(...d) || 1), k = this.x; this.style(c, o.e || 2.4, o.tirets, o.alpha);
    k.beginPath(); k.moveTo(this.X(p[0] - n * d[0]), this.Y(p[1] - n * d[1])); k.lineTo(this.X(p[0] + n * d[0]), this.Y(p[1] + n * d[1])); k.stroke(); k.globalAlpha = 1;
  }
  fleche(a, b, c, o = {}) {
    const k = this.x, A = [this.X(a[0]), this.Y(a[1])], B = [this.X(b[0]), this.Y(b[1])], l = Math.hypot(B[0] - A[0], B[1] - A[1]);
    if (l < 3) return this.point(b, c, 3);
    const u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l], t = Math.min(12, l * .6);
    this.style(c, o.e || 3, o.tirets, o.alpha);
    k.beginPath(); k.moveTo(...A); k.lineTo(B[0] - u[0] * t * .8, B[1] - u[1] * t * .8); k.stroke(); k.setLineDash([]);
    k.beginPath(); k.moveTo(...B); k.lineTo(B[0] - t * u[0] + t * .5 * u[1], B[1] - t * u[1] - t * .5 * u[0]); k.lineTo(B[0] - t * u[0] - t * .5 * u[1], B[1] - t * u[1] + t * .5 * u[0]); k.fill(); k.globalAlpha = 1;
  }
  point(p, c, r = 4.5, alpha = 1) { this.style(c, 1, false, alpha); this.x.beginPath(); this.x.arc(this.X(p[0]), this.Y(p[1]), r, 0, 7); this.x.fill(); this.x.globalAlpha = 1; }
  cercle(o, r, c, opt = {}) { this.style(c, opt.e || 1.5, opt.tirets, opt.alpha); this.x.beginPath(); this.x.ellipse(this.X(o[0]), this.Y(o[1]), Math.abs(this.X(r) - this.X(0)), Math.abs(this.Y(r) - this.Y(0)), 0, 0, 7); this.x.stroke(); this.x.globalAlpha = 1; }
  texte(p, t, c = 't', o = {}) {
    const k = this.x; k.font = o.police || 'italic 15px Georgia, serif'; k.textAlign = o.al || 'left'; k.globalAlpha = 1; k.setLineDash([]);
    const X = this.X(p[0]) + (o.dx || 0), Y = this.Y(p[1]) + (o.dy || 0);
    k.strokeStyle = COUL.fond; k.lineWidth = 4; k.lineJoin = 'round'; if (c !== 'fond') k.strokeText(t, X, Y); k.fillStyle = COUL[c] || c; k.fillText(t, X, Y);
  }
  etiquette(X, Y, t, c = 't', al = 'left') { const k = this.x; k.font = '600 13px system-ui, sans-serif'; k.textAlign = al; k.globalAlpha = 1; k.setLineDash([]); k.strokeStyle = COUL.fond; k.lineWidth = 4; k.strokeText(t, X, Y); k.fillStyle = COUL[c] || c; k.fillText(t, X, Y); }
}

/* ---------- Un labo vivant dans la page ---------- */
let labosVivants = [];
function arreterLabos() { labosVivants.forEach(l => l.stop()); labosVivants = []; }
const suiviLabo = id => (etat.labo[id] || (etat.labo[id] = { m: [] }));
const laboFait = id => !!(etat.labo[id] && etat.labo[id].fait);

function htmlLabo(id, integre) {
  const d = LABOS[id], sv = etat.labo[id] || { m: [] };
  return `<div class="labo${integre ? ' integre' : ''}" data-labo="${id}">
    ${integre ? `<div class="labo-tete"><span class="etq">Manipule</span><b>${d.titre}</b></div>` : ''}
    <p class="labo-idee">${fmt(d.idee)}</p>
    <div class="toile"><canvas aria-label="${echapper(d.titre)}"></canvas></div>
    <div class="lecture" aria-live="off"></div>
    <div class="ctrls"></div>
    <div class="missions"><h3>Défis</h3>${d.missions.map((m, i) => `<div class="mission${sv.m[i] ? ' ok' : ''}" data-i="${i}"><span class="coche">${sv.m[i] ? '✓' : i + 1}</span><div>${fmt(m.t)}</div></div>`).join('')}</div>
    <div class="labo-fin"${laboFait(id) ? '' : ' hidden'}>${finLabo(d)}</div></div>`;
}
const finLabo = d => `<div class="bloc b-thm"><span class="etq">À retenir</span>${fmtLecon(d.retenir)}</div>
  <div class="bloc b-met"><span class="etq">À l'écrit</span>${fmtLecon(d.ecrit)}</div>`;

function animerLabos(racine = document) { racine.querySelectorAll('[data-labo]').forEach(el => { if (!el._vivant) { el._vivant = true; labosVivants.push(new Labo(el)); } }); }

class Labo {
  constructor(el) {
    this.el = el; this.d = LABOS[el.dataset.labo]; this.s = this.d.etat ? this.d.etat() : {};
    this.toile = el.querySelector('canvas'); this.ctx = this.toile.getContext('2d'); this.prise = null;
    this.controles(); this.taille();
    this.surTaille = () => { this.taille(); this.demander(); };
    window.addEventListener('resize', this.surTaille);
    const pos = ev => { const b = this.toile.getBoundingClientRect(); return [ev.clientX - b.left, ev.clientY - b.top]; };
    this.toile.addEventListener('touchstart', ev => { const b = this.toile.getBoundingClientRect(), t = ev.touches[0]; if (this.proche(t.clientX - b.left, t.clientY - b.top)) ev.preventDefault(); }, { passive: false });
    this.toile.addEventListener('pointerdown', ev => {
      const [X, Y] = pos(ev); this.prise = this.proche(X, Y); this.debut = [X, Y];
      if (this.prise) { try { this.toile.setPointerCapture(ev.pointerId); } catch (e) { /* pointeur simulé */ } this.bouger(X, Y); }
    });
    this.toile.addEventListener('pointermove', ev => { if (this.prise) this.bouger(...pos(ev)); });
    const fin = ev => {
      if (!this.prise && this.d.touche && this.debut && ev.type === 'pointerup') {
        const [X, Y] = pos(ev);
        if (Math.hypot(X - this.debut[0], Y - this.debut[1]) < 10) { this.d.touche(this.s, this.c.iX(X), this.c.iY(Y), this.c); this.demander(); }
      }
      this.prise = null; this.debut = null;
    };
    this.toile.addEventListener('pointerup', fin); this.toile.addEventListener('pointercancel', fin);
    this.demander();
  }
  controles() {
    const boite = this.el.querySelector('.ctrls');
    (this.d.ctrl || []).forEach(c => {
      const div = document.createElement('div');
      if (c.opts) {
        div.className = 'c-choix';
        c.opts.forEach(([v, lib]) => { const b = document.createElement('button'); b.innerHTML = fmt(lib); b.dataset.v = v; b.addEventListener('click', () => { this.s[c.k] = v; if (c.apres) c.apres(this.s); this.demander(); }); div.appendChild(b); });
      } else if (c.bouton) {
        div.className = 'c-bouton'; const b = document.createElement('button'); b.textContent = c.bouton; b.addEventListener('click', () => { c.act(this.s, this); this.demander(); }); div.appendChild(b);
      } else {
        div.className = 'c-curseur';
        div.innerHTML = `<label><span>${fmt(c.lib)}</span><output></output></label><input type="range" min="${c.min}" max="${c.max}" step="${c.pas}" aria-label="${echapper(c.lib.replace(/\$/g, ''))}">`;
        const inp = div.querySelector('input');
        inp.addEventListener('input', () => { this.s[c.k] = Number(inp.value); if (c.apres) c.apres(this.s); this.demander(); });
      }
      div._c = c; boite.appendChild(div);
    });
  }
  majControles() {
    this.el.querySelectorAll('.ctrls > div').forEach(div => {
      const c = div._c; div.hidden = !!(c.si && !c.si(this.s));
      if (c.opts) div.querySelectorAll('button').forEach(b => b.classList.toggle('actif', String(this.s[c.k]) === b.dataset.v));
      else if (!c.bouton) { div.querySelector('input').value = this.s[c.k]; div.querySelector('output').textContent = c.f ? c.f(this.s[c.k], this.s) : nb(this.s[c.k], c.pas < 1 ? (c.pas < .1 ? 2 : 1) : 0); }
    });
  }
  taille() {
    const L = this.toile.parentElement.clientWidth || 340, H = Math.round(L * this.d.ratio), r = Math.min(3, window.devicePixelRatio || 1);
    this.L = L; this.H = H; this.toile.width = L * r; this.toile.height = H * r; this.toile.style.height = H + 'px'; this.ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  listePoignees() { return this.d.poignees ? this.d.poignees(this.s) : []; }
  proche(X, Y) {
    let mieux = null, dm = 46;
    this.listePoignees().forEach((p, i) => { const d = Math.hypot(this.c.X(p.x) - X, this.c.Y(p.y) - Y); if (d < dm) { dm = d; mieux = i + 1; } });
    return mieux;
  }
  bouger(X, Y) { const p = this.listePoignees()[this.prise - 1]; if (p) { p.va(this.c.iX(X), this.c.iY(Y)); this.demander(); } }
  demander() { if (!this.rafs) this.rafs = requestAnimationFrame(t => { this.rafs = 0; this.rendre(t); }); }
  rendre(t) {
    if (!this.el.isConnected) return this.stop();
    const s = this.s, d = this.d;
    if (s.joue && d.anime) { const dt = this.avant ? Math.min(.05, (t - this.avant) / 1000) : .016; this.avant = t; if (d.anime(s, dt) === false) s.joue = false; }
    if (!s.joue) this.avant = 0;
    this.ctx.clearRect(0, 0, this.L, this.H);
    this.c = new Crayon(this.ctx, this.L, this.H, d.vue(s));
    d.dessine(this.c, s);
    for (const p of this.listePoignees()) {
      const k = this.ctx, X = this.c.X(p.x), Y = this.c.Y(p.y); k.setLineDash([]);
      k.globalAlpha = .25; k.fillStyle = COUL[p.c || 'a']; k.beginPath(); k.arc(X, Y, 17, 0, 7); k.fill();
      k.globalAlpha = 1; k.beginPath(); k.arc(X, Y, 7.5, 0, 7); k.fill(); k.strokeStyle = '#fff'; k.lineWidth = 2; k.stroke();
    }
    const l = this.el.querySelector('.lecture'), h = d.lecture ? d.lecture(s) : '';
    if (h !== this.derniere) { l.innerHTML = fmt(h); this.derniere = h; }
    this.majControles(); this.verifier();
    if (s.joue) this.demander();
  }
  verifier() {
    const sv = suiviLabo(this.d.id); let neuf = false;
    this.d.missions.forEach((m, i) => {
      if (sv.m[i] || !m.ok(this.s)) return;
      sv.m[i] = 1; neuf = true;
      const e = this.el.querySelector(`.mission[data-i="${i}"]`); e.classList.add('ok', 'neuf'); e.querySelector('.coche').textContent = '✓';
      etat.xp += 5; vibrer(25);
    });
    if (!neuf) return;
    if (this.d.missions.every((_, i) => sv.m[i]) && !sv.fait) {
      sv.fait = aujourdhui(); etat.xp += 10; confettis();
      const f = this.el.querySelector('.labo-fin'); f.hidden = false; f.classList.add('neuf');
      if (typeof surProgres === 'function') surProgres();
    }
    marquerJour(); sauver();
  }
  stop() { window.removeEventListener('resize', this.surTaille); if (this.rafs) cancelAnimationFrame(this.rafs); this.s.joue = false; }
}

/* Petite pluie de confettis, sans dépendance. */
function confettis() {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const b = document.createElement('div'); b.className = 'confettis'; const c = ['a', 'm', 'b', 'v'];
  b.innerHTML = Array.from({ length: 36 }, () => `<i style="left:${Math.random() * 100}%;background:${COUL[c[Math.floor(Math.random() * 4)]]};animation-delay:${Math.random() * .4}s;animation-duration:${1.4 + Math.random()}s;--r:${Math.random() * 900 - 450}deg"></i>`).join('');
  document.body.appendChild(b); setTimeout(() => b.remove(), 3000);
}
