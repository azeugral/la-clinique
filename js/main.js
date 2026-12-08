(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WA = '5519991933694';
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* topo + gaveta */
  const topo = $('#topo'), burger = $('#burger'), gaveta = $('#gaveta');
  const solido = () => topo.classList.toggle('solido', scrollY > 10);
  addEventListener('scroll', solido, { passive: true }); solido();
  const fecha = () => { gaveta.hidden = true; burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => { const ab = gaveta.hidden; gaveta.hidden = !ab; burger.setAttribute('aria-expanded', String(ab)); });
  $$('a', gaveta).forEach(a => a.addEventListener('click', fecha));

  /* hero: a fita métrica atravessa o quadro e deixa o depois para trás */
  const HERO = [
    ['1', 'Drenagem linfática', 'Junho de 2023'],
    ['2', 'Drenagem linfática', 'Maio de 2023'],
    ['3', 'Drenagem linfática', 'De frente · maio de 2023'],
    ['4', 'Drenagem linfática', 'Julho de 2023'],
    ['5', 'Drenagem linfática', 'Maio de 2023'],
    ['6', 'Drenagem linfática', 'Junho de 2023'],
  ];
  const quadro = $('#quadro'), ant = $('#qAnt'), dep = $('#qDep'), prox = $('#qProx'), fita = $('#fita'), fitaIn = $('#fitaIn');
  const lado = $('.h-dir'), fT = $('#fichaT'), fS = $('#fichaS');
  const suf = () => (innerWidth < 760 ? '-m' : '');
  const src = (i, t) => `img/h/${HERO[i][0]}${t}${suf()}.webp`;
  if (suf()) { ant.src = src(0, 'a'); dep.src = src(0, 'd'); }
  const cache = [];
  const preload = i => ['a', 'd'].forEach(t => { const im = new Image(); im.src = src(i, t); cache.push(im); });
  HERO.forEach((_, i) => i && setTimeout(() => preload(i), 600 + i * 150));

  const marcas = () => {
    const h = fitaIn.clientHeight, passo = 26; let html = '';
    for (let y = passo, n = 1; y < h; y += passo, n++) html += `<i style="top:${y}px">${n}</i>`;
    fitaIn.innerHTML = html;
  };
  marcas(); addEventListener('resize', marcas);

  const setP = p => {
    quadro.style.setProperty('--p', p + '%');
    quadro.style.setProperty('--pf', (p / 100).toFixed(4));
    quadro.style.setProperty('--td', p > 14 ? 1 : 0);
    quadro.style.setProperty('--ta', p < 86 ? 1 : 0);
  };
  const io = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let atual = 0, t0 = performance.now(), visivel = true, pausa = 0;
  const INI = 300, VARRE = 1150, TROCA = 4400, FIM = 4900;
  let trocou = false;
  setP(0);
  const passo = (agora) => {
    if (!visivel || document.hidden) { pausa = agora; requestAnimationFrame(passo); return; }
    if (pausa) { t0 += agora - pausa; pausa = 0; }
    const t = agora - t0;
    if (reduz) setP(100);
    else if (t < INI) setP(0);
    else if (t < INI + VARRE) setP(io((t - INI) / VARRE) * 100);
    else setP(100);
    if (t >= TROCA && !trocou) {
      trocou = true;
      const n = (atual + 1) % HERO.length;
      prox.src = src(n, 'a'); prox.classList.add('on'); fita.classList.add('off'); lado.classList.add('troca');
    }
    if (t >= FIM) {
      atual = (atual + 1) % HERO.length;
      ant.src = src(atual, 'a'); dep.src = src(atual, 'd'); setP(reduz ? 100 : 0);
      fT.textContent = HERO[atual][1]; fS.textContent = HERO[atual][2]; lado.classList.remove('troca');
      prox.style.transition = 'none'; prox.classList.remove('on'); void prox.offsetWidth; prox.style.transition = '';
      fita.classList.remove('off'); trocou = false; t0 = agora;
    }
    requestAnimationFrame(passo);
  };
  new IntersectionObserver(e => { visivel = e[0].isIntersecting; }).observe(quadro);
  requestAnimationFrame(a => { t0 = a; passo(a); });

  /* entrada leve ao rolar */
  const rev = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); rev.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  const olha = () => $$('.rev:not(.vis)').forEach(el => rev.observe(el));
  olha();

  /* resultados: pares de drenagem publicados pela clínica */
  const PARES = [
    ['01', 'julho de 2024'], ['02', 'junho de 2023'], ['04', 'maio de 2023'], ['05', 'maio de 2023'], ['06', 'maio de 2023'], ['07', 'fevereiro de 2024'],
    ['08', 'maio de 2023'], ['09', 'abril de 2023'], ['10', 'julho de 2023'], ['11', 'maio de 2023'], ['12', 'maio de 2023'], ['13', 'maio de 2023'],
    ['14', 'julho de 2024'], ['16', 'maio de 2023'], ['17', 'maio de 2023'], ['18', 'abril de 2023'], ['19', 'junho de 2023'], ['20', 'maio de 2023'],
  ];
  const grade = $('#grade'), mais = $('#mais'), VIS = 12;
  grade.innerHTML = PARES.map(([n, d], i) => `<button class="item rev" type="button" data-i="${i}"${i >= VIS ? ' hidden' : ''} aria-label="Ampliar antes e depois de drenagem, ${d}">
    <span class="par"><span class="m"><img src="img/r/${n}a.webp" alt="Antes da drenagem" width="760" height="475" draggable="false"><span class="tg">Antes</span></span>
    <span class="m"><img src="img/r/${n}d.webp" alt="Depois da drenagem" width="760" height="475" draggable="false"><span class="tg tg-d">Depois</span></span></span></button>`).join('');
  olha();
  mais.addEventListener('click', () => { $$('.item[hidden]', grade).forEach(b => b.hidden = false); mais.hidden = true; olha(); });

  /* lightbox */
  const lb = $('#lb'), lbA = $('#lbA'), lbD = $('#lbD'), lbInfo = $('#lbInfo');
  let li = 0, foco = null;
  const mostra = i => { li = (i + PARES.length) % PARES.length; const [n, d] = PARES[li]; lbA.src = `img/r/${n}a-g.webp`; lbD.src = `img/r/${n}d-g.webp`; lbInfo.textContent = `Drenagem linfática · ${d}`; };
  const abre = i => { foco = document.activeElement; mostra(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbX').focus(); };
  const fechaLb = () => { lb.hidden = true; document.body.style.overflow = ''; foco && foco.focus(); };
  grade.addEventListener('click', e => { const b = e.target.closest('.item'); if (b) abre(+b.dataset.i); });
  $('#lbX').addEventListener('click', fechaLb);
  $('#lbP').addEventListener('click', () => mostra(li - 1));
  $('#lbN').addEventListener('click', () => mostra(li + 1));
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') fechaLb(); if (e.key === 'ArrowLeft') mostra(li - 1); if (e.key === 'ArrowRight') mostra(li + 1); });
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) mostra(li + (dx < 0 ? 1 : -1)); x0 = null; });

  /* formulário → WhatsApp */
  const form = $('#form');
  const marca = v => { const r = $(`#chipsObj input[value="${v}"]`); if (r) r.checked = true; };
  $$('[data-quero]').forEach(a => a.addEventListener('click', () => marca(a.dataset.quero)));
  $('#lbQuero').addEventListener('click', () => {
    const d = PARES[li][1]; fechaLb(); marca('Drenagem linfática');
    form.sobre.value = `Vi no site o antes e depois de drenagem (${d}) e quero um resultado assim.`;
    $('#marcar').scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome = form.nome.value.trim(), erro = $('#erroNome');
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    const obj = (form.querySelector('input[name=obj]:checked') || {}).value;
    const l = [`Olá, Laís! Sou *${nome}* e quero agendar uma avaliação.`, ''];
    if (obj) l.push(`*Procuro:* ${obj}`);
    if (form.regiao.value) l.push(`*Região:* ${form.regiao.value}`);
    if (form.meta.value) l.push(`*Quanto quero perder:* ${form.meta.value}`);
    if (form.horario.value) l.push(`*Melhor horário:* ${form.horario.value}`);
    if (form.sobre.value.trim()) l.push(`*Sobre mim:* ${form.sobre.value.trim()}`);
    l.push('', '(pedido enviado pelo site)');
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(l.join('\n'))}`, '_blank', 'noopener');
  });
  form.nome.addEventListener('input', () => { if (form.nome.value.trim()) $('#erroNome').hidden = true; });
})();
