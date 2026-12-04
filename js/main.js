/* ICL Brasília — interações */
(() => {
  "use strict";

  /* ======= CONFIG ======= */
  // Número que recebe as fichas (formato internacional, só dígitos).
  // Substituir pelo WhatsApp oficial do ICL quando disponível.
  const WHATSAPP = "556133643300";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ======= DATA ======= */
  const SPECS = [
    { n: "Cirurgia Geral", g: "cir", img: "cirurgia", d: "Trata doenças que pedem intervenção cirúrgica em diferentes regiões do corpo, com foco em procedimentos seguros e recuperação planejada.", l: ["Hérnias e vesícula", "Nódulos e cistos que precisam ser retirados", "Avaliação de indicação cirúrgica"] },
    { n: "Cirurgia do Aparelho Digestivo", g: "cir", img: "imagem", d: "Cuida do esôfago, estômago, intestino, fígado e vias biliares quando o tratamento precisa passar pela cirurgia.", l: ["Refluxo e problemas no estômago", "Doenças da vesícula e do fígado", "Alterações intestinais com indicação cirúrgica"] },
    { n: "Cirurgia Plástica", g: "cir", img: "medica", d: "Procedimentos estéticos e reparadores, planejados com cuidado para unir segurança, naturalidade e bem-estar.", l: ["Cirurgias estéticas de corpo e rosto", "Reconstrução após tratamentos ou acidentes", "Correção de cicatrizes"] },
    { n: "Ortopedia", g: "cir", img: "raiox", d: "Diagnóstico e tratamento de ossos, articulações, músculos e ligamentos, do acompanhamento clínico à cirurgia.", l: ["Lesões esportivas e de ligamentos", "Dores articulares persistentes", "Fraturas e desgaste das articulações"] },
    { n: "Buco Maxilo Facial", g: "cir", img: "exames", d: "Cirurgias da face, da boca e dos maxilares, com atenção à função e à harmonia do rosto.", l: ["Extração de sisos inclusos", "Correção da mordida e dos maxilares", "Traumas na face"] },
    { n: "Proctologia", g: "cir", img: "jaleco", d: "Atendimento discreto e acolhedor para doenças do intestino grosso, reto e ânus.", l: ["Hemorroidas e fissuras", "Sangramento ou dor ao evacuar", "Avaliação e acompanhamento preventivo"] },
    { n: "Ginecologia", g: "mulher", img: "alta", d: "Saúde da mulher em todas as fases da vida, com acompanhamento clínico e procedimentos ginecológicos.", l: ["Consultas de rotina e prevenção", "Miomas, cistos e endometriose", "Procedimentos ginecológicos"] },
    { n: "Mastologia", g: "mulher", img: "maos", d: "Prevenção, diagnóstico e tratamento das doenças da mama, com escuta atenta em cada etapa.", l: ["Nódulos ou alterações na mama", "Acompanhamento preventivo", "Cirurgias da mama"] },
    { n: "Anestesiologia", g: "clin", img: "sala-branca", d: "A especialidade que garante conforto e segurança durante a cirurgia, da avaliação pré-anestésica até o despertar.", l: ["Avaliação pré-anestésica", "Dúvidas sobre o tipo de anestesia", "Controle da dor no pós-operatório"] },
    { n: "Angiologia e Vascular", g: "clin", img: "pressao", d: "Cuida da circulação: artérias, veias e vasos linfáticos, com tratamentos clínicos e cirúrgicos.", l: ["Varizes e vasinhos", "Inchaço e dor nas pernas", "Problemas de circulação"] },
    { n: "Otorrinolaringologia", g: "clin", img: "medico2", d: "Ouvido, nariz e garganta, com tratamentos clínicos e cirurgias para respirar, ouvir e dormir melhor.", l: ["Sinusite e desvio de septo", "Amígdalas e adenoide", "Ronco e alterações na audição"] },
    { n: "Dermatologia", g: "clin", img: "derma", d: "Saúde da pele, cabelos e unhas, com procedimentos clínicos e pequenas cirurgias dermatológicas.", l: ["Retirada de pintas e lesões", "Acompanhamento de manchas", "Tratamentos da pele"] },
    { n: "Nefrologia", g: "clin", img: "lab", d: "Acompanha a saúde dos rins e o equilíbrio do organismo, inclusive em pacientes que vão passar por cirurgia.", l: ["Alterações em exames de função renal", "Pressão alta de difícil controle", "Acompanhamento de doença renal"] },
  ];
  const GROUP = { cir: "Cirúrgica", mulher: "Saúde da mulher", clin: "Clínica e suporte" };

  // [nome, cobre cirurgia]
  const PLANS = [
    ["Allianz Saúde (somente nacional)", 1], ["Assefaz", 1], ["Bacen", 1], ["Bradesco", 1], ["BRB Saúde", 1], ["Casembrapa", 1], ["Cassi", 1], ["Casec (Codevasf)", 1], ["Conab", 1], ["ECT Postal Saúde", 1], ["E-Vida", 1], ["Fascal", 1], ["Gama Saúde", 1], ["Notredame", 1], ["Omint / Skill", 1], ["Petrobras", 1], ["Plan Assiste MPDFT", 1], ["Plan Assiste MPM", 1], ["Plan Assiste MPT", 1], ["Plan Assiste MPF", 1], ["Proasa", 1], ["Saúde Caixa", 1], ["STM Plans / JMU", 1], ["Serpro", 1], ["SulAmérica", 1], ["TST Saúde", 1], ["TRE", 1], ["TJDFT Pró-Saúde", 1], ["TRF Pró-Social", 1], ["TRT 10ª Região", 1], ["Unafisco", 1], ["Unimed Seguros", 1], ["Unimed Central Nacional", 1], ["Smile Saúde", 1], ["S1 Saúde", 1], ["Quality", 1],
    ["AFEB Brasal", 0], ["ASSEDF / Vida Card FID", 0], ["CAEME-GO", 0], ["CAESAN", 0], ["CAMED", 0], ["Care Plus", 0], ["CNTI", 0], ["Faceb", 0], ["GDF Saúde", 0], ["Gravia", 0], ["Life Empresarial", 0], ["PMDF", 0], ["Real Grandeza (demais planos)", 0], ["Real Grandeza (Salvus e Salutem)", 0], ["STJ Pró-Ser", 0], ["STF-Med", 0], ["Doutor Hoje", 0],
  ];
  const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

  /* ======= HEADER ======= */
  const top = $("#top");
  const onScrollHeader = () => top.classList.toggle("is-solid", scrollY > 40);
  addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  const burger = $(".burger"), mnav = $("#mobileNav");
  const setMenu = open => {
    burger.setAttribute("aria-expanded", open);
    mnav.hidden = !open;
    top.classList.toggle("is-solid", open || scrollY > 40);
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a, button", mnav).forEach(a => a.addEventListener("click", () => setMenu(false)));

  /* ======= HERO WATER (ripples) ======= */
  (() => {
    const cv = $(".hero__water"), ctx = cv.getContext("2d"), hero = $(".hero"), lens = $(".lens");
    let W, H, dpr, rings = [], running = true, last = 0, lastMove = 0;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const center = () => {
      const r = lens.getBoundingClientRect(), h = hero.getBoundingClientRect();
      return { x: r.left - h.left + r.width / 2, y: r.top - h.top + r.height / 2, rad: r.width / 2 };
    };
    const drop = (x, y, r0, max, a, w) => rings.push({ x, y, r: r0, max, a, w, a0: a });
    size(); addEventListener("resize", size);

    if (reduce) {
      const c = center();
      for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.arc(c.x, c.y, c.rad + i * 46, 0, 7); ctx.strokeStyle = `rgba(255,255,255,${.1 - i * .015})`; ctx.stroke(); }
      return;
    }
    hero.addEventListener("pointermove", e => {
      const now = performance.now();
      if (now - lastMove < 90) return;
      lastMove = now;
      const h = hero.getBoundingClientRect();
      drop(e.clientX - h.left, e.clientY - h.top, 2, 140 + Math.random() * 60, .35, 1);
    });
    hero.addEventListener("pointerdown", e => {
      const h = hero.getBoundingClientRect();
      for (let i = 0; i < 3; i++) drop(e.clientX - h.left, e.clientY - h.top, 2 - i * 22, 320, .5, 1.2);
    });
    new IntersectionObserver(([en]) => { running = en.isIntersecting; if (running) requestAnimationFrame(loop); }).observe(hero);

    function loop(t) {
      if (!running) return;
      if (t - last > 2200) {
        last = t;
        const c = center();
        drop(c.x, c.y, c.rad + 4, Math.max(W, H) * .75, .32, 1.1);
      }
      ctx.clearRect(0, 0, W, H);
      rings = rings.filter(r => r.a > .004 && r.r < r.max);
      for (const r of rings) {
        r.r += .55 + r.r * .004;
        r.a = r.a0 * (1 - r.r / r.max);
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.r, r.r * .92, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(190,225,220,${r.a})`;
        ctx.lineWidth = r.w;
        ctx.stroke();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  })();

  /* ======= COUNTERS ======= */
  const fmt = n => n.toLocaleString("pt-BR");
  const countUp = el => {
    const to = +el.dataset.count, suf = el.dataset.suffix || "";
    if (reduce) { el.textContent = fmt(to) + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = t => {
      const p = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(Math.round(to * e)) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!reduce) $$("[data-count]").forEach(el => el.textContent = "0" + (el.dataset.suffix || ""));
  setTimeout(() => $$("[data-count]").forEach(countUp), 700);

  /* ======= SCROLL-DRIVEN SCENES ======= */
  const journey = $(".journey"), track = $(".journey__track"), draw = $(".suture__draw"), prog = $(".journey__progress");
  const stages = $$(".stage");
  const sLen = draw.getTotalLength();
  draw.style.setProperty("--len", sLen);
  const structurePin = $(".structure__pin"), frame = $(".structure__frame");
  const isDesktop = () => innerWidth > 900;

  const scenes = () => {
    const vh = innerHeight;
    if (isDesktop()) {
      // Jornada: rolagem horizontal
      const r = journey.getBoundingClientRect();
      const total = journey.offsetHeight - vh;
      const p = clamp(-r.top / total, 0, 1);
      const dist = track.scrollWidth - innerWidth;
      track.style.transform = `translate3d(${-dist * p}px,0,0)`;
      draw.style.setProperty("--off", sLen * (1 - p));
      prog.style.setProperty("--p", p);
      stages.forEach(s => {
        const b = s.getBoundingClientRect();
        s.classList.toggle("is-near", b.left < innerWidth * .85);
      });

      // Estrutura: imagem abre até a borda
      const sr = structurePin.getBoundingClientRect();
      const sp = clamp(-sr.top / (structurePin.offsetHeight - vh), 0, 1);
      const e = 1 - Math.pow(1 - clamp(sp / .7, 0, 1), 3);
      frame.style.setProperty("--ins", `${12 * (1 - e)}%`);
      frame.style.setProperty("--insx", `${14 * (1 - e)}%`);
      frame.style.setProperty("--rad", `${36 * (1 - e)}px`);
      frame.style.setProperty("--sc", 1.15 - .15 * e);
      frame.style.setProperty("--co", clamp((sp - .45) / .35, 0, 1));
    }
    // Valores: palavras acendem
    const lr = lit.getBoundingClientRect();
    const lp = clamp((vh * .85 - lr.top) / (lr.height + vh * .35), 0, 1);
    const on = Math.round(words.length * lp);
    words.forEach((w, i) => w.classList.toggle("on", i < on));
  };

  // prepara as palavras
  const lit = $("#litText");
  const KEY = ["humanização,", "integridade,", "credibilidade,", "competência", "respeito."];
  lit.innerHTML = lit.textContent.trim().split(/\s+/).map(w => `<span class="w${KEY.includes(w.toLowerCase()) ? " k" : ""}">${w}</span>`).join(" ");
  const words = $$(".w", lit);
  if (reduce) words.forEach(w => w.classList.add("on"));

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { scenes(); ticking = false; });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  scenes();

  /* ======= ESPECIALIDADES · MAPA DO CORPO ======= */
  const byName = n => SPECS.find(s => s.n === n);
  const REGIONS = [
    { id: "cabeca", t: "Cabeça e face", x: 100, y: 40, s: ["Otorrinolaringologia", "Buco Maxilo Facial"] },
    { id: "torax", t: "Tórax e mamas", x: 100, y: 120, s: ["Mastologia"] },
    { id: "abdome", t: "Abdômen", x: 100, y: 168, s: ["Cirurgia Geral", "Cirurgia do Aparelho Digestivo"] },
    { id: "rins", t: "Rins", x: 122, y: 192, s: ["Nefrologia"] },
    { id: "pelve", t: "Pelve", x: 100, y: 236, s: ["Ginecologia", "Proctologia"] },
    { id: "artic", t: "Ossos e articulações", x: 128, y: 338, s: ["Ortopedia"] },
    { id: "pernas", t: "Pernas e circulação", x: 76, y: 384, s: ["Angiologia e Vascular"] },
    { id: "corpo", t: "Pele e corpo inteiro", x: 166, y: 258, s: ["Dermatologia", "Cirurgia Plástica", "Anestesiologia"], all: true },
  ];

  // silhueta: metade esquerda espelhada, suavizada com Catmull-Rom
  const LEFT = [[89,80],[74,86],[60,92],[52,104],[48,124],[45,150],[42,176],[38,204],[34,232],[31,250],[30,262],[34,270],[39,266],[41,254],[44,232],[49,206],[54,180],[58,156],[62,134],[66,150],[69,175],[70,196],[66,220],[63,244],[65,280],[69,312],[72,340],[69,368],[73,398],[76,422],[68,438],[72,446],[89,446],[91,432],[88,418],[89,384],[91,346],[94,308],[97,280],[100,264]];
  const PTS = LEFT.concat(LEFT.slice(0, -1).reverse().map(([x, y]) => [200 - x, y]));
  const smooth = P => {
    let d = `M${P[0][0]} ${P[0][1]}`;
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
    }
    return d;
  };
  const bodyPath = $("#bmBody");
  bodyPath.setAttribute("d", smooth(PTS));
  $$(".bm__lines .bm__body").forEach(p => p.style.setProperty("--bl", Math.ceil(p.getTotalLength())));
  const bmSection = $(".body-map");
  if (reduce) $$(".bm__lines .bm__body").forEach(p => p.style.setProperty("--bl", 0));
  new IntersectionObserver(([en], o) => { if (en.isIntersecting) { bmSection.classList.add("is-in"); o.disconnect(); } }, { threshold: .25 }).observe(bmSection);

  const NS = "http://www.w3.org/2000/svg";
  const dotsG = $("#bmDots"), wash = $(".bm__wash"), svg = $(".bm__svg"), panel = $("#bmPanel"), regs = $("#bmRegions");
  REGIONS.forEach((r, i) => {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "bm__dot"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button");
    g.setAttribute("aria-label", `${r.t}: ${r.s.join(", ")}`); g.dataset.i = i;
    g.innerHTML = `<circle class="hit" cx="${r.x}" cy="${r.y}" r="13"/><circle class="ring" cx="${r.x}" cy="${r.y}" r="5"/><circle class="core" cx="${r.x}" cy="${r.y}" r="4.5"/>`;
    dotsG.appendChild(g);
  });
  regs.innerHTML = REGIONS.map((r, i) => `<button class="bm__reg" role="tab" type="button" data-i="${i}" aria-selected="false" aria-controls="bmPanel"><span>${r.t}</span><em>${r.s.length}</em></button>`).join("");

  let bmCur = -1;
  const selectRegion = i => {
    if (i === bmCur) return;
    bmCur = i;
    const r = REGIONS[i];
    $$(".bm__dot", dotsG).forEach(d => d.classList.toggle("is-on", +d.dataset.i === i));
    $$(".bm__reg", regs).forEach(b => b.setAttribute("aria-selected", +b.dataset.i === i));
    svg.classList.toggle("is-all", !!r.all);
    wash.style.transform = r.all ? "translate(100px,230px) scale(5)" : `translate(${r.x}px,${r.y}px) scale(1)`;
    wash.style.opacity = r.all ? .5 : 1;
    panel.innerHTML = `
      <h3 class="bm__pt">${r.t}</h3>
      <p class="bm__ps">${r.s.length === 1 ? "1 especialidade cuida desta região" : `${r.s.length} especialidades cuidam desta região`}</p>
      <div class="bm__cards">${r.s.map(n => { const s = byName(n); return `
        <article class="bm__card">
          <img src="assets/img/${s.img}.jpg" alt="" loading="lazy">
          <div>
            <h3>${s.n}</h3>
            <p>${s.d}</p>
            <button type="button" data-esp="${s.n}">Conversar sobre ${s.n}</button>
          </div>
        </article>`; }).join("")}
      </div>`;
  };
  dotsG.addEventListener("click", e => { const d = e.target.closest(".bm__dot"); if (d) selectRegion(+d.dataset.i); });
  dotsG.addEventListener("keydown", e => {
    const d = e.target.closest(".bm__dot");
    if (d && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); selectRegion(+d.dataset.i); }
  });
  regs.addEventListener("click", e => { const b = e.target.closest(".bm__reg"); if (b) selectRegion(+b.dataset.i); });
  regs.addEventListener("keydown", e => {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const n = (bmCur + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + REGIONS.length) % REGIONS.length;
    selectRegion(n); $$(".bm__reg", regs)[n].focus();
  });
  panel.addEventListener("click", e => { const b = e.target.closest("[data-esp]"); if (b) openModal(e, { esp: b.dataset.esp, el: b }); });
  selectRegion(2);

  /* ======= CHECKLIST ======= */
  const CK = "icl-checklist";
  const saved = JSON.parse(localStorage.getItem(CK) || "{}");
  const boxes = $$("#checklist input");
  const fg = $(".ring__fg"), C = 2 * Math.PI * 52;
  const MSG = [
    "Comece pelo pedido médico: ele orienta todo o resto.",
    "Bom começo. Siga no seu ritmo.",
    "Você já passou da metade.",
    "Falta pouco para estar tudo pronto.",
    "Tudo pronto. Leve esta lista com você no dia.",
  ];
  const updRing = () => {
    const n = boxes.filter(b => b.checked).length;
    fg.style.strokeDashoffset = C * (1 - n / boxes.length);
    $("#ringNum").textContent = n;
    const st = $("#prepStatus");
    st.textContent = n === 0 ? MSG[0] : n === boxes.length ? MSG[4] : n >= 6 ? MSG[3] : n >= 4 ? MSG[2] : MSG[1];
    st.classList.toggle("is-done", n === boxes.length);
  };
  boxes.forEach(b => {
    b.checked = !!saved[b.dataset.k];
    b.addEventListener("change", () => {
      saved[b.dataset.k] = b.checked;
      localStorage.setItem(CK, JSON.stringify(saved));
      updRing();
    });
  });
  updRing();

  /* ======= CONVÊNIOS ======= */
  const ICON_OK = `<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m8.5 14.5 3.6 3.6 7.4-8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`;
  const ICON_NO = `<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M9 14h10" stroke="currentColor" stroke-width="1.8"/></svg>`;

  const match = q => {
    const k = norm(q);
    if (!k) return [];
    return PLANS.filter(p => norm(p[0]).includes(k)).sort((a, b) => norm(a[0]).indexOf(k) - norm(b[0]).indexOf(k)).slice(0, 8);
  };
  const hl = (name, q) => {
    const i = name.toLowerCase().indexOf(q.toLowerCase());
    return i < 0 ? name : `${name.slice(0, i)}<mark>${name.slice(i, i + q.length)}</mark>${name.slice(i + q.length)}`;
  };

  // combobox reutilizável
  function combo(input, sugEl, onPick) {
    let items = [], idx = -1;
    const close = () => { sugEl.classList.remove("is-on"); input.setAttribute("aria-expanded", "false"); idx = -1; };
    const render = () => {
      items = match(input.value);
      if (!items.length) {
        sugEl.innerHTML = input.value.trim() ? `<li aria-disabled="true"><span>Nenhum convênio encontrado</span></li>` : "";
        sugEl.classList.toggle("is-on", !!input.value.trim());
        return;
      }
      sugEl.innerHTML = items.map((p, i) => `<li role="option" id="${sugEl.id}-${i}" data-i="${i}" aria-selected="${i === idx}"><span>${hl(p[0], input.value.trim())}</span><small>${p[1] ? "consulta e cirurgia" : "consulta"}</small></li>`).join("");
      sugEl.classList.add("is-on"); input.setAttribute("aria-expanded", "true");
    };
    input.addEventListener("input", () => { idx = -1; render(); if (!input.value.trim()) onPick(null); });
    input.addEventListener("focus", () => input.value.trim() && render());
    input.addEventListener("keydown", e => {
      if (!sugEl.classList.contains("is-on")) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        idx = (idx + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        render(); input.setAttribute("aria-activedescendant", `${sugEl.id}-${idx}`);
      } else if (e.key === "Enter") {
        e.preventDefault(); e.stopPropagation();
        const p = items[idx < 0 ? 0 : idx];
        if (p) { input.value = p[0]; onPick(p); close(); }
      } else if (e.key === "Escape") { e.stopPropagation(); close(); }
    });
    sugEl.addEventListener("pointerdown", e => {
      const li = e.target.closest("li[data-i]");
      if (!li) return;
      e.preventDefault();
      const p = items[+li.dataset.i];
      input.value = p[0]; onPick(p); close();
    });
    input.addEventListener("blur", () => setTimeout(close, 120));
  }

  const result = $("#planResult");
  const showPlan = p => {
    if (!p) { result.innerHTML = `<p class="plan-result__empty">Comece a digitar para ver a cobertura.</p>`; return; }
    result.innerHTML = `<h3>${p[0]}</h3>
      <div class="cov">
        <div class="yes">${ICON_OK}<span><b>Consulta</b><small>Aceito no ICL</small></span></div>
        <div class="${p[1] ? "yes" : "no"}">${p[1] ? ICON_OK : ICON_NO}<span><b>Cirurgia</b><small>${p[1] ? "Aceito no ICL" : "Consulte opções particulares"}</small></span></div>
      </div>`;
  };
  combo($("#planInput"), $("#planSug"), showPlan);
  $("#planCloud").innerHTML = PLANS.slice().sort((a, b) => a[0].localeCompare(b[0], "pt")).map(p => `<button type="button" class="${p[1] ? "c" : ""}" data-n="${p[0]}">${p[0]}</button>`).join("");
  $("#planCloud").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const p = PLANS.find(x => x[0] === b.dataset.n);
    $("#planInput").value = p[0]; showPlan(p);
    $("#planInput").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  });

  /* =========================================================
     FORMULÁRIO · Ficha de atendimento
     ========================================================= */
  const modal = $("#modal"), box = $(".modal__box"), form = $("#leadForm");
  const steps = $$(".step", form), TOTAL = steps.length;
  const nextBtn = $("#nextBtn"), prevBtn = $("#prevBtn"), nav = $("#flowNav");
  const dots = $$(".stitch__dots i"), stitch = $(".stitch");
  let cur = 1, data = {}, modalFocus = null, waUrl = "#";

  // chips de especialidade
  $("#espChips").innerHTML = SPECS.map(s => `<button type="button" class="chip" data-v="${s.n}">${s.n}</button>`).join("") +
    `<button type="button" class="chip chip--alt" data-v="Ainda não sei">Ainda não sei, preciso de orientação</button>`;

  const fichaSet = (k, v) => {
    const row = $(`.ficha [data-f="${k}"]`); if (!row) return;
    const dd = $("dd", row);
    if (dd.textContent === (v || "—")) return;
    dd.textContent = v || "—";
    row.classList.toggle("is-filled", !!v);
    if (v) { row.classList.remove("is-filled"); void row.offsetWidth; row.classList.add("is-filled"); }
  };

  const syncSel = () => {
    $$("[data-name]", form).forEach(g => {
      const n = g.dataset.name;
      $$(".opt, .chip", g).forEach(o => o.classList.toggle("is-sel", data[n] === o.dataset.v));
    });
  };

  const cobText = () => data.tipo === "Particular" ? "Particular" : data.tipo === "Convênio" ? (data.plano ? data.plano : "Convênio") : "";

  const show = (n, back = false) => {
    cur = n;
    steps.forEach(s => {
      const on = +s.dataset.step === n;
      s.classList.toggle("is-on", on);
      s.classList.toggle("is-back", on && back);
    });
    $("#flowCount").textContent = `Etapa ${n} de ${TOTAL}`;
    nav.classList.toggle("has-back", n > 1);
    nextBtn.textContent = n === TOTAL ? "Enviar ficha pelo WhatsApp" : "Continuar";
    stitch.style.setProperty("--sp", (n - 1) / (TOTAL - 1));
    dots.forEach((d, i) => { d.classList.toggle("on", i < n - 1); d.classList.toggle("cur", i === n - 1); });
    const focusEl = $(".is-sel", steps[n - 1]) || $(".opt, .chip, input", steps[n - 1]);
    if (focusEl && modal.classList.contains("is-open")) setTimeout(() => focusEl.focus({ preventScroll: true }), 60);
  };

  const valid = n => {
    if (n === 1) return !!data.quem;
    if (n === 2) return !!data.esp;
    if (n === 3) return !!data.momento;
    if (n === 4) {
      const e = $("#err4");
      if (!data.tipo) { e.textContent = "Escolha convênio ou particular para continuar."; return false; }
      if (data.tipo === "Convênio" && !$("#fPlan").value.trim()) { e.textContent = "Digite o nome do seu convênio para continuar."; $("#fPlan").focus(); return false; }
      e.textContent = ""; return true;
    }
    if (n === 5) {
      const e = $("#err5"), nm = $("#fNome"), fn = $("#fFone");
      const digits = fn.value.replace(/\D/g, "");
      nm.parentElement.classList.toggle("is-err", nm.value.trim().length < 3);
      fn.parentElement.classList.toggle("is-err", digits.length < 10);
      if (nm.value.trim().length < 3) { e.textContent = "Informe seu nome completo."; nm.focus(); return false; }
      if (digits.length < 10) { e.textContent = "Informe um WhatsApp com DDD, por exemplo (61) 99999-0000."; fn.focus(); return false; }
      if (!data.periodo) { e.textContent = "Escolha o melhor período para falarmos com você."; return false; }
      if (!$("#fOk").checked) { e.textContent = "Marque a autorização de contato para enviar a ficha."; return false; }
      e.textContent = ""; return true;
    }
    return true;
  };

  const advance = () => {
    if (!valid(cur)) {
      const st = steps[cur - 1];
      st.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300 });
      return;
    }
    if (cur < TOTAL) show(cur + 1); else submit();
  };
  nextBtn.addEventListener("click", advance);
  prevBtn.addEventListener("click", () => cur > 1 && show(cur - 1, true));

  // escolha de opções
  form.addEventListener("click", e => {
    const o = e.target.closest(".opt, .chip"); if (!o) return;
    const g = o.closest("[data-name]"); if (!g) return;
    const n = g.dataset.name;
    data[n] = o.dataset.v;
    syncSel();
    o.classList.add("pop"); setTimeout(() => o.classList.remove("pop"), 400);
    if (n === "quem") fichaSet("quem", data.quem);
    if (n === "esp") fichaSet("esp", data.esp);
    if (n === "momento") fichaSet("momento", data.momento);
    if (n === "periodo") { fichaSet("periodo", data.periodo); $("#err5").textContent = ""; }
    if (n === "tipo") {
      $("#planPick").hidden = data.tipo !== "Convênio";
      $("#err4").textContent = "";
      fichaSet("cob", cobText());
      if (data.tipo === "Convênio") { setTimeout(() => $("#fPlan").focus(), 80); return; }
    }
    // avanço automático nas perguntas de escolha única
    if (["quem", "esp", "momento"].includes(n) || (n === "tipo" && data.tipo === "Particular")) {
      setTimeout(() => cur === +g.closest(".step").dataset.step && advance(), 380);
    }
  });

  // convênio dentro do form
  const fInfo = $("#fPlanInfo");
  combo($("#fPlan"), $("#fPlanSug"), p => {
    data.plano = p ? p[0] : "";
    data.planoCir = p ? !!p[1] : null;
    fichaSet("cob", cobText());
    if (!p) { fInfo.textContent = ""; fInfo.className = "plan-pick__info"; return; }
    const cirurgico = /cirurgia|orçamento/i.test(data.momento || "");
    if (p[1]) { fInfo.textContent = "Ótimo: este convênio cobre consulta e cirurgia no ICL."; fInfo.className = "plan-pick__info ok"; }
    else { fInfo.textContent = cirurgico ? "Este convênio cobre consultas no ICL. Para a cirurgia, a recepção apresenta as opções particulares." : "Este convênio cobre consultas no ICL."; fInfo.className = "plan-pick__info warn"; }
  });
  $("#fPlan").addEventListener("input", e => {
    data.plano = e.target.value.trim();
    fichaSet("cob", cobText());
    if (!match(e.target.value).length && e.target.value.trim()) { fInfo.textContent = "Não encontramos este convênio na lista. A recepção confirma a cobertura com você."; fInfo.className = "plan-pick__info warn"; }
  });

  // nome e telefone na ficha
  $("#fNome").addEventListener("input", e => { fichaSet("nome", e.target.value.trim()); e.target.parentElement.classList.remove("is-err"); });
  $("#fFone").addEventListener("input", e => {
    let d = e.target.value.replace(/\D/g, "").slice(0, 11);
    let out = d;
    if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 6) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    e.target.value = out;
    e.target.parentElement.classList.remove("is-err");
  });
  $("#fOk").addEventListener("change", () => $("#err5").textContent = "");

  // teclado: letras A–D escolhem, Enter avança, Esc fecha
  modal.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key === "Tab") { trap(e); return; }
    if (modal.classList.contains("is-done")) return;
    const tag = e.target.tagName;
    if (e.key === "Enter" && tag !== "BUTTON" && tag !== "A") { e.preventDefault(); advance(); return; }
    if (tag === "INPUT") return;
    const k = e.key.toUpperCase();
    if (/^[A-D]$/.test(k)) {
      const opt = $$(".opt", steps[cur - 1]).find(o => $("kbd", o)?.textContent === k);
      if (opt) { opt.click(); e.preventDefault(); }
    }
  });
  function trap(e) {
    const f = $$("button, a[href], input, [tabindex]:not([tabindex='-1'])", box).filter(el => el.offsetParent !== null && !el.disabled);
    if (!f.length) return;
    const first = f[0], lastEl = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
  }

  const buildMsg = () => {
    const nome = $("#fNome").value.trim();
    const lines = [
      "Olá, ICL! Vim pelo site e gostaria de atendimento.",
      "",
      `*Nome:* ${nome}`,
      `*Atendimento:* ${data.quem}`,
      `*Especialidade:* ${data.esp}`,
      `*Momento:* ${data.momento}`,
      `*Cobertura:* ${data.tipo === "Convênio" ? `Convênio ${data.plano}` : "Particular"}`,
      `*Melhor período:* ${data.periodo}`,
      `*WhatsApp:* ${$("#fFone").value}`,
    ];
    return lines.join("\n");
  };

  function submit() {
    waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildMsg())}`;
    $("#waAgain").href = waUrl;
    const first = $("#fNome").value.trim().split(/\s+/)[0];
    $("#doneTitle").textContent = `Ficha enviada, ${first}.`;
    stitch.style.setProperty("--sp", 1);
    dots.forEach(d => { d.classList.add("on"); d.classList.remove("cur"); });
    modal.classList.add("is-done");
    setTimeout(() => $("#done").focus(), 100);
    window.open(waUrl, "_blank", "noopener");
  }

  const reset = () => {
    data = {}; form.reset();
    $$(".ficha [data-f]").forEach(r => { r.classList.remove("is-filled"); $("dd", r).textContent = "—"; });
    $("#planPick").hidden = true;
    fInfo.textContent = ""; $("#err4").textContent = ""; $("#err5").textContent = "";
    $$(".field").forEach(f => f.classList.remove("is-err"));
    modal.classList.remove("is-done");
    $("#fichaNo").textContent = `Nº ${String(Math.floor(1000 + Math.random() * 9000))}`;
    syncSel(); show(1);
  };
  $("#redo").addEventListener("click", reset);

  function openModal(e, preset) {
    // a abertura nasce do botão clicado (limitada à caixa) e o raio cobre a caixa inteira
    const src = (preset && preset.el) || (e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget : null);
    const b = box.getBoundingClientRect();
    const t = src ? src.getBoundingClientRect() : { left: b.right - 40, top: b.bottom - 40, width: 0, height: 0 };
    const ox = clamp(t.left + t.width / 2 - b.left, 0, b.width), oy = clamp(t.top + t.height / 2 - b.top, 0, b.height);
    const rad = Math.hypot(Math.max(ox, b.width - ox), Math.max(oy, b.height - oy)) + 40;
    box.style.setProperty("--ox", `${ox}px`);
    box.style.setProperty("--oy", `${oy}px`);
    box.style.setProperty("--cr", `${rad}px`);
    if (modal.classList.contains("is-done") || !Object.keys(data).length) reset();
    if (preset && preset.esp) {
      data.esp = preset.esp; fichaSet("esp", data.esp); syncSel();
      if (cur === 2 || cur === 1) show(data.quem ? 3 : 1);
    }
    modalFocus = document.activeElement;
    modal.classList.remove("is-settled");
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    clearTimeout(openModal.t);
    openModal.t = setTimeout(() => modal.classList.add("is-settled"), reduce ? 0 : 850);
    document.body.style.overflow = "hidden";
    $(".fab").classList.add("is-hidden");
    setTimeout(() => show(cur), 120);
  }
  function closeModal() {
    clearTimeout(openModal.t);
    modal.classList.remove("is-open", "is-settled"); modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    $(".fab").classList.remove("is-hidden");
    modalFocus && modalFocus.focus && modalFocus.focus();
  }
  $$(".js-open-form").forEach(b => b.addEventListener("click", e => openModal(e)));
  $$("[data-mclose]").forEach(b => b.addEventListener("click", closeModal));

  reset();
})();
