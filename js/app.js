/* Solar 015: funil de atendimento (perguntas -> WhatsApp).
   CONFIGURAÇÃO: edite EMPRESA e WHATSAPP logo abaixo. */
// ===== CONFIGURE AQUI =====
var EMPRESA = "Solar 015";
var WHATSAPP = "5515997590896"; // código do país + DDD, só dígitos
// ==========================
var $ = function (id) { return document.getElementById(id) };
var RM = matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------- Perguntas (índice 0 = "Ainda não tenho", 1 = "Já tenho placas") ---------- */
var S1 = { q: ["Você já tem", "energia solar?"], s: "Toque em uma das opções abaixo para continuar:", o: [["Ainda não tenho", "Quero colocar placas e economizar na conta de luz", "sun"], ["Já tenho placas", "Quero limpar, revisar, ampliar ou colocar baterias", "wrench"]] };
var HAS2 = { q: ["O que você precisa", "no seu sistema hoje?"], s: "Escolha o serviço desejado:", o: [["Aumentar as placas", "", "plus"], ["Limpeza e revisão", "", "spark"], ["Gerando pouco ou parado", "", "down"], ["Colocar baterias", "", "bat"]] };
var HAS3 = { q: ["Quem instalou", "o seu sistema?"], s: "Assim já puxamos seu atendimento mais rápido:", o: [["Foi a Solar 015", "", "check"], ["Outra empresa", "", "bld"], ["Não sei informar", "", "help"]] };
var NO2 = { q: ["Onde você quer", "instalar as placas?"], s: "Escolha o tipo de local:", o: [["Casa", "", "home"], ["Empresa", "", "bld"], ["Comércio", "", "store"], ["Área rural", "", "sprout"]] };
var NO3 = { q: ["Quanto vem", "sua conta de luz?"], s: "Pode ser um valor aproximado:", o: [["Até R$ 300", "", "bars1"], ["R$ 300 a R$ 800", "", "bars2"], ["R$ 800 a R$ 2.000", "", "bars3"], ["Acima de R$ 2.000", "", "bars4"]] };
var NO4 = { q: ["Qual o tipo de telhado", "ou local de instalação?"], s: "Escolha o que mais se parece com o seu:", o: [["Telha de barro", "", "barro"], ["Telha de Eternit", "", "eternit"], ["Telha metálica", "", "metal"], ["Calhetão", "", "calh"], ["Laje", "", "laje"], ["Solo", "", "solo"], ["Não sei informar", "", "help"]] };
var ans = [], fs = 0, lead = { name: "", city: "" }, stage = 0, lastIdx = 0, spinTarget = 0, wob = 0;
function tot() { return ans.length && ans[0] === 0 ? 4 : 3; }
function steps() { if (!ans.length) return [S1]; return ans[0] === 1 ? [S1, HAS2, HAS3] : [S1, NO2, NO3, NO4]; }
function label(i) { return steps()[i].o[ans[i]][0]; }
function first() { var f = lead.name.split(/\s+/)[0] || ""; f = f.charAt(0).toUpperCase() + f.slice(1); return f.length > 14 ? f.slice(0, 14) : f; }
function tc(s) { var low = { de: 1, da: 1, do: 1, das: 1, dos: 1, e: 1 }; return s.trim().toLowerCase().split(/\s+/).map(function (w, i) { return (i && low[w]) ? w : w.charAt(0).toUpperCase() + w.slice(1); }).join(" "); }
var NEED = ["ampliar o meu sistema (colocar mais placas)", "limpeza e revisão das placas", "avaliação técnica: o sistema está gerando pouco ou parou de funcionar", "instalação de baterias no meu sistema"];
var HIST = ["foi feita pela " + EMPRESA + " (já sou cliente)", "foi feita por outra empresa", "não sei informar quem instalou"];
var WHERE = ["minha casa", "minha empresa", "meu comércio", "minha propriedade rural"];
var ROOF = ["telha de barro", "telha de Eternit", "telha metálica", "calhetão", "laje", "solo (instalação no chão)", "não sei informar"];
function message() {
  var L = ["*Nome:* " + lead.name, "*Cidade/bairro:* " + lead.city], t;
  if (ans[0] === 1) {
    t = "Olá! Vim pelo site da " + EMPRESA + " e preciso de atendimento para o meu sistema solar.";
    L.push("*Situação:* já tenho energia solar", "*Preciso de:* " + NEED[ans[1]], "*Instalação:* " + HIST[ans[2]]);
  } else {
    var c = label(2).replace(/^(Até|Acima)/, function (m) { return m.toLowerCase(); });
    t = "Olá! Vim pelo site da " + EMPRESA + " e gostaria de um orçamento de energia solar.";
    L.push("*Situação:* ainda não tenho energia solar", "*Local da instalação:* " + WHERE[ans[1]], "*Conta de luz:* " + c + " por mês", "*Tipo de telhado:* " + ROOF[ans[3]]);
  }
  return t + "\n\n" + L.map(function (x) { return "• " + x; }).join("\n") + "\n\nPode me ajudar?";
}
function messageOld() {
  var t = "Olá! Vim pelo site da " + EMPRESA + ". Meu nome é " + lead.name + " e sou de " + lead.city + ". ";
  if (ans[0] === 1) t += "Já tenho placas solares e preciso de: " + label(1).toLowerCase() + ". Sobre projeto: " + label(2).toLowerCase() + ".";
  else t += "Ainda não tenho energia solar e quero instalar em: " + label(1).toLowerCase() + ". Minha conta de luz fica na faixa: " + label(2) + ". Podem me passar um orçamento?";
  return t;
}

/* ---------- Interface ---------- */
function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
function title(lines, sub) {
  var h = $("head"); h.textContent = ""; var h1 = el("h1"), k = 0;
  lines.forEach(function (L, li) {
    var d = el("span", "l" + (li ? " l2" : ""));
    L.split(" ").forEach(function (w) { var s = el("span", "w", w); s.style.animationDelay = (k++ * 70) + "ms"; d.appendChild(s); d.appendChild(document.createTextNode(" ")); });
    h1.appendChild(d);
  });
  h.appendChild(h1); if (sub) h.appendChild(el("p", "sub", sub));
}
var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
var WA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c.3 2.8 3.2 5.7 6 6l1.3-1.6-2.2-1.2-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1.2-2.2z" fill="currentColor" stroke="none"/></svg>';

function formStep(tray) {
  var isName = fs === 0, v0 = isName ? lead.name : lead.city;
  tray.className = "tray form";
  var wrap = el("div", "field"), inp = el("input"), btn = el("button", "send");
  inp.type = "text"; inp.maxLength = 40; inp.value = v0; inp.autocomplete = isName ? "given-name" : "address-level2";
  inp.placeholder = isName ? "Seu nome" : "Cidade ou bairro"; inp.setAttribute("aria-label", inp.placeholder);
  btn.type = "button"; btn.setAttribute("aria-label", "Continuar"); btn.innerHTML = ARROW;
  var hint = el("p", "hint");
  function paint() {
    var v = inp.value.trim(); hint.textContent = "";
    if (isName) {
      if (v.length >= 2) { var f = v.split(/\s+/)[0]; f = f.charAt(0).toUpperCase() + f.slice(1); hint.appendChild(document.createTextNode("Prazer, ")); hint.appendChild(el("b", "", f + "!")); }
      else hint.textContent = "Aperte Enter para continuar";
    } else hint.textContent = v.length >= 2 ? "Perfeito! Agora é só enviar." : "Pode ser só o bairro ou a cidade.";
  }
  function submit() {
    var v = inp.value.trim();
    if (v.length < 2) { wrap.classList.remove("shake"); void wrap.offsetWidth; wrap.classList.add("shake"); inp.focus(); return; }
    if (isName) lead.name = tc(v); else lead.city = tc(v);
    fs++; render();
  }
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
  inp.addEventListener("input", function () { wob = .35; paint(); });
  btn.onclick = submit;
  wrap.appendChild(inp); wrap.appendChild(btn); tray.appendChild(wrap); tray.appendChild(hint); paint();
  setTimeout(function () { inp.focus(); }, 350);
}
function render() {
  var n = ans.length, TT = tot(), isEnd = n >= TT && fs >= 2;
  if (isEnd && !document.body.classList.contains("is-end") && !document.body.classList.contains("end-entering")) {
    document.body.classList.add("end-entering");
    $("gl").style.opacity = "0";
    clearTimeout(endTimer);
    endTimer = setTimeout(function () {
      render();
      endTimer = setTimeout(finishEndTransition, RM ? 0 : 450);
    }, RM ? 0 : 450);
    return;
  }
  document.body.classList.remove("step-leaving");
  var d = $("dock"); d.textContent = "";
  var idx = n < TT ? n : TT + fs;
  stage = idx >= TT + 2 ? 6 : Math.min(idx, 5); roofColor(stage);
  if (stage !== 6) {
    document.body.classList.remove("is-end", "end-entering", "end-revealing");
    clearTimeout(endTimer);
    clearTimeout(endRevealTimer);
    if (endLogo) {
      endLogo.style.removeProperty("--end-logo-x");
      endLogo.style.removeProperty("--end-logo-y");
      endLogo.style.removeProperty("--end-logo-scale");
    }
  }
  if (R && !document.hidden && !loopRaf) loopRaf = requestAnimationFrame(loop);
  if (idx !== lastIdx) spinTarget += (idx > lastIdx ? 1 : -1) * Math.PI * 2; lastIdx = idx;
  var pct = Math.round(idx / (TT + 2) * 100);
  $("mt").style.width = pct + "%"; $("mp").textContent = pct + "% · " + Math.min(idx + 1, TT + 2) + "/" + (TT + 2);
  $("back").className = "pill back" + (idx > 0 ? " on" : "");
  [].forEach.call(document.querySelectorAll(".glow"), function (g, i) { g.className = "glow" + (i === stage ? " on" : ""); });
  var tray = el("div", "tray");
  if (!isEnd) document.body.classList.remove("is-end");
  if (n < TT) {
    var st = steps()[n]; title(st.q, st.s); tray.className = "tray c" + st.o.length;
    st.o.forEach(function (o, i) {
      var b = el("button", "opt"); b.type = "button"; b.style.animationDelay = (250 + i * 80) + "ms";
      var ic = el("span", "ic"); ic.innerHTML = ICON[o[2]] || ""; b.appendChild(ic);
      var tx = el("span", "tx"); tx.appendChild(el("b", "", o[0])); if (o[1]) tx.appendChild(el("small", "", o[1])); b.appendChild(tx);
      var cv = el("span", "chev"), ky = el("span", "key", String(i + 1)), sv = el("span", "cs"); ky.setAttribute("aria-hidden", "true"); sv.innerHTML = CHEV; cv.appendChild(ky); cv.appendChild(sv); b.appendChild(cv);
      b.onpointermove = function (e) { var r = b.getBoundingClientRect(); b.style.setProperty("--mx", (e.clientX - r.left) + "px"); b.style.setProperty("--my", (e.clientY - r.top) + "px"); };
      b.onclick = function () {
        if (busy) return;
        busy = 1;
        b.classList.add("pick");
        var lastQuestion = ans.length + 1 >= tot();
        if (lastQuestion && !RM) document.body.classList.add("step-leaving");
        setTimeout(function () { busy = 0; ans.push(i); render(); }, RM ? 0 : (lastQuestion ? 300 : 170));
      };
      tray.appendChild(b);
    });
  } else if (fs === 0) {
    title(["Quase lá!", "Como posso te chamar?"], "Digite seu nome e aperte Enter:"); formStep(tray);
  } else if (fs === 1) {
    title([first() + ", em qual", "cidade ou bairro você está?"], "Assim a equipe já confirma o atendimento na sua região:"); formStep(tray);
  } else {
    title(["Tudo certo, " + first() + "!", "Agora é só chamar."], "Sua mensagem já vai preenchida para a nossa equipe:");
    tray.className = "tray end";
    var c = el("div", "chips"); ans.map(function (_, i) { return label(i); }).concat([lead.city]).forEach(function (x) { c.appendChild(el("em", "", x)); }); tray.appendChild(c);
    var a = el("a", "cta"); a.innerHTML = WA + "<span>Continuar no WhatsApp</span>" + ARROW;
    a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message()); a.target = "_blank"; a.rel = "noopener";
    tray.appendChild(a);
    var actions = el("div", "end-actions");
    var back = el("button", "again end-back", "Voltar");
    back.type = "button";
    back.setAttribute("aria-label", "Voltar para a ultima pergunta");
    back.onclick = function () { ans.pop(); fs = 0; render(); };
    var r = el("button", "again", "Refazer respostas"); r.type = "button"; r.onclick = function () { ans = []; fs = 0; lead = { name: "", city: "" }; render(); };
    actions.appendChild(back);
    actions.appendChild(r);
    tray.appendChild(actions);
  }
  d.appendChild(tray);
}
$("back").onclick = function () { if (ans.length >= tot() && fs > 0) fs--; else ans.pop(); render(); };

/* ---------- Placas 3D (Three.js, procedural) ---------- */
var mx = 0, my = 0, tmx = 0, tmy = 0;
addEventListener("pointermove", function (e) { tmx = e.clientX / innerWidth * 2 - 1; tmy = e.clientY / innerHeight * 2 - 1; }, { passive: true });
var POSE = [{ ry: -.38, rx: -.22, s: 1 }, { ry: .30, rx: -.18, s: 1.02 }, { ry: -.22, rx: -.26, s: 1.04 }, { ry: 0, rx: -.10, s: 1.07 }];
// azul (como na foto), verde-claro, azul, dourado
var PAL = [
  { a: "#091a4a", b: "#1a3d8c", hi: "#7aa0ff" },
  { a: "#06362d", b: "#17896b", hi: "#7ff0c4" },
  { a: "#08266e", b: "#2c66ee", hi: "#9bbcff" },
  { a: "#043a44", b: "#0e90a8", hi: "#7fe4f2" },
  { a: "#1d1250", b: "#5a45d6", hi: "#b3a6ff" },
  { a: "#4a1c05", b: "#d4571a", hi: "#ffb48a" },
  { a: "#c2cddb", b: "#d6dfe9", hi: "#5b6b82", white: true }
];
var cur = { ry: -.38, rx: -.22, s: .75, spin: 0 }, TEX = [], shown = 0, fadeTo = -1, fade = 0;
var LAST = { p: 0, s: 1, rx: 0, ry: 0 };
var R, scene, camera, arr, key, matA, matB, frameMat, portrait = null, aw = 1, ah = 1, visH = 1;
var doc = document.documentElement;

function cellTexture(p) {
  var CW = 1024, CH = 512, c = document.createElement("canvas"); c.width = CW; c.height = CH; var x = c.getContext("2d");
  x.fillStyle = p.white ? "#9aa8ba" : "#050c26"; x.fillRect(0, 0, CW, CH);
  var pad = 24, gap = 4, mid = 14, cols = 12, rows = 6, hw = (CW - pad * 2 - mid) / 2, cw = hw / cols, ch = (CH - pad * 2) / rows;
  x.fillStyle = p.white ? "#b6c2d1" : "#e8eef8"; x.fillRect(pad, pad, CW - pad * 2, CH - pad * 2);               // grade entre as células
  for (var h = 0; h < 2; h++) for (var r = 0; r < rows; r++) for (var k = 0; k < cols; k++) {
    var X = pad + h * (hw + mid) + k * cw + gap / 2, Y = pad + r * ch + gap / 2, W = cw - gap, H = ch - gap;
    var g = x.createLinearGradient(X, Y, X + W, Y + H); g.addColorStop(0, p.b); g.addColorStop(1, p.a);
    x.fillStyle = g; x.fillRect(X, Y, W, H);
    x.fillStyle = p.white ? "rgba(15,30,60," + (Math.random() * .028) + ")" : "rgba(0,0,0," + (Math.random() * .2) + ")"; x.fillRect(X, Y, W, H);
    x.strokeStyle = p.hi; x.globalAlpha = p.white ? .32 : .22; x.lineWidth = 1;
    for (var f = 1; f < 4; f++) { var fx = X + W * f / 4; x.beginPath(); x.moveTo(fx, Y); x.lineTo(fx, Y + H); x.stroke(); }
    x.globalAlpha = 1;
  }
  if (p.white) {
    // detalhes amarelos sutis na divisória central e cantos das células
    x.fillStyle = "rgba(255, 184, 0, .55)";
    x.fillRect(pad + hw + mid / 2 - 1, pad, 2, CH - pad * 2);
    for (var h2 = 0; h2 < 2; h2++) for (var r2 = 0; r2 <= rows; r2++) for (var k2 = 0; k2 <= cols; k2++) {
      var nx = pad + h2 * (hw + mid) + k2 * cw, ny = pad + r2 * ch;
      x.fillStyle = "rgba(29, 78, 216, .68)";
      x.beginPath(); x.arc(nx, ny, 3.1, 0, 6.283); x.fill();
      if ((r2 + k2) % 2 === 0) {
        x.fillStyle = "rgba(255, 184, 0, .9)";
        x.beginPath(); x.arc(nx, ny, 1.35, 0, 6.283); x.fill();
      }
    }
  } else {
    x.fillStyle = "#ffffff";                                                          // nós da grade
    for (var h2 = 0; h2 < 2; h2++) for (var r2 = 0; r2 <= rows; r2++) for (var k2 = 0; k2 <= cols; k2++) {
      x.beginPath(); x.arc(pad + h2 * (hw + mid) + k2 * cw, pad + r2 * ch, 2.2, 0, 6.283); x.fill();
    }
  }
  var sh = x.createLinearGradient(0, 0, CW, CH);                                       // brilho diagonal do vidro
  sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(.42, p.white ? "rgba(255,255,255,.35)" : "rgba(255,255,255,.10)"); sh.addColorStop(.5, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = sh; x.fillRect(0, 0, CW, CH);
  var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = Math.min(R.capabilities.getMaxAnisotropy(), 4); return t;
}
function getTex(i) { return TEX[i] || (TEX[i] = cellTexture(PAL[i])); }
function setA(i) { var t = getTex(i); matA.map = matA.emissiveMap = t; }
function buildArray() {
  if (arr) scene.remove(arr);
  arr = new THREE.Group();
  var cols = portrait ? 2 : 3, rows = 2, gp = .09, pw = 2.1, ph = 1.12;
  var fg = new THREE.BoxGeometry(pw, ph, .06), gg = new THREE.PlaneGeometry(pw - .1, ph - .1), cg = new THREE.BoxGeometry(.1, .06, .045);
  for (var i = 0; i < cols; i++) for (var j = 0; j < rows; j++) {
    var p = new THREE.Group(), f = new THREE.Mesh(fg, frameMat), g = new THREE.Mesh(gg, matA), g2 = new THREE.Mesh(gg, matB);
    g.position.z = .034; g2.position.z = .0355; p.add(f); p.add(g); p.add(g2);
    [-1, 1].forEach(function (sx) { [-.3, .3].forEach(function (cy) { var cl = new THREE.Mesh(cg, frameMat); cl.position.set(sx * (pw / 2 + .04), cy, 0); p.add(cl); }); });
    var px = (i - (cols - 1) / 2) * (pw + gp), py = (j - (rows - 1) / 2) * (ph + gp);
    p.position.set(px, py, 0);
    p.userData.baseX = px;
    p.userData.baseY = py;
    arr.add(p);
  }
  aw = cols * pw + (cols - 1) * gp + .2; ah = rows * ph + (rows - 1) * gp; scene.add(arr);
  arr.position.y = LAST.p; arr.scale.setScalar(LAST.s); arr.rotation.set(LAST.rx, LAST.ry, 0);
}
function fit() {
  var W = doc.clientWidth, H = doc.clientHeight; R.setSize(W, H, false);
  var p = W <= H; if (p !== portrait) { portrait = p; buildArray(); }
  camera.aspect = W / H;
  var t = Math.tan(camera.fov * Math.PI / 360), fw = portrait ? .88 : .74, fh = portrait ? .42 : .38;
  var dist = Math.max(ah / fh / (2 * t), aw / fw / (2 * t * camera.aspect)) * 1.18;
  camera.position.set(0, 0, dist); camera.updateProjectionMatrix(); visH = 2 * dist * t;
  if (arr) R.render(scene, camera);
}
function init3d() {
  R = new THREE.WebGLRenderer({ canvas: $("gl"), antialias: true, alpha: true, powerPreference: "high-performance" });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); R.outputEncoding = THREE.sRGBEncoding;
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(28, 1, 4, 80);
  var es = new THREE.Scene();
  es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: "varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec3 p;void main(){float h=p.y*.5+.5;vec3 top=vec3(.32,.5,.92);vec3 mid=vec3(.95,.82,.6);vec3 low=vec3(.3,.36,.5);vec3 c=mix(mid,top,smoothstep(.5,.95,h));c=mix(low,c,smoothstep(.2,.5,h));float s=pow(max(dot(p,normalize(vec3(.35,.45,.8))),0.),40.);c+=vec3(1.,.9,.6)*s*3.;gl_FragColor=vec4(c,1.);}"
  })));
  scene.environment = new THREE.PMREMGenerator(R).fromScene(es).texture;
  getTex(0);
  var opt = { emissive: 0xffffff, emissiveIntensity: .34, metalness: 0, roughness: .3, clearcoat: .8, clearcoatRoughness: .1, envMapIntensity: .5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
  matA = new THREE.MeshPhysicalMaterial(Object.assign({ map: TEX[0], emissiveMap: TEX[0] }, opt));
  matB = new THREE.MeshPhysicalMaterial(Object.assign({ map: TEX[0], emissiveMap: TEX[0], transparent: true, opacity: 0, depthWrite: false, visible: false }, opt));
  frameMat = new THREE.MeshStandardMaterial({ color: 0xd3d9e2, metalness: .85, roughness: .3, envMapIntensity: 1.3 });
  scene.add(new THREE.HemisphereLight(0xdbe8ff, 0x8a96b4, .4));
  key = new THREE.DirectionalLight(0xfff3d6, 1.5); key.position.set(3, 3, 5); scene.add(key);
  fit(); addEventListener("resize", fit);
}
var endLogo = $("endLogo"), endRevealTimer = 0;
var t0 = performance.now(), lastNow = t0, prevMx = 9, prevMy = 9, loopRaf = 0, endTimer = 0;
function finishEndTransition() {
  document.body.classList.remove("end-entering");
  document.body.classList.add("is-end", "end-revealing");
  if (endLogo && !RM) {
    requestAnimationFrame(function () {
      var targetRect = document.querySelector(".logo img").getBoundingClientRect();
      var startRect = endLogo.getBoundingClientRect();
      endLogo.style.setProperty("--end-logo-x", ((targetRect.left + targetRect.width / 2) - innerWidth / 2) + "px");
      endLogo.style.setProperty("--end-logo-y", ((targetRect.top + targetRect.height / 2) - innerHeight / 2) + "px");
      endLogo.style.setProperty("--end-logo-scale", (targetRect.width / startRect.width).toFixed(4));
    });
  }
  document.body.querySelectorAll(".ui button, .ui a, .ui input").forEach(function (el) {
    el.style.pointerEvents = "auto";
  });
  endRevealTimer = setTimeout(function () {
    document.body.classList.remove("end-revealing");
    if (endLogo) {
      endLogo.style.removeProperty("--end-logo-x");
      endLogo.style.removeProperty("--end-logo-y");
      endLogo.style.removeProperty("--end-logo-scale");
    }
  }, RM ? 0 : 950);
}
function loop(now) {
  loopRaf = 0;
  if (!R || document.hidden || document.body.classList.contains("is-end") || document.body.classList.contains("end-entering")) { lastNow = now; return; }
  var dt = Math.min((now - lastNow) / 16.667, 3); lastNow = now;
  var endWall = stage === 6;
  var t = (now - t0) / 1000, P = endWall ? { ry: 0, rx: 0, s: cur.s } : POSE[stage % POSE.length];
  var k6 = 1 - Math.pow(.94, dt), k55 = 1 - Math.pow(.945, dt), k45 = 1 - Math.pow(.955, dt);
  mx += (tmx - mx) * k6; my += (tmy - my) * k6; wob *= Math.pow(.92, dt);
  cur.ry += (P.ry - cur.ry) * k55; cur.rx += (P.rx - cur.rx) * k55; cur.s += (P.s - cur.s) * k55; cur.spin += (spinTarget - cur.spin) * k45;
  var targetEmissive = endWall ? 0 : .34, targetEnv = endWall ? .18 : .5, targetKey = endWall ? .65 : 1.5;
  matA.emissiveIntensity += (targetEmissive - matA.emissiveIntensity) * k55;
  matA.envMapIntensity += (targetEnv - matA.envMapIntensity) * k55;
  matB.emissiveIntensity = matA.emissiveIntensity;
  matB.envMapIntensity = matA.envMapIntensity;
  key.intensity += (targetKey - key.intensity) * k55;
  // troca de cor: cruza a textura nova por cima da atual
  var want = fadeTo >= 0 ? fadeTo : shown;
  if (stage !== want) {
    if (fadeTo >= 0) { setA(fadeTo); shown = fadeTo; fadeTo = -1; }
    if (stage !== shown) { fadeTo = stage; var nt = getTex(stage); matB.map = matB.emissiveMap = nt; fade = 0; matB.visible = true; }
  }
  if (fadeTo >= 0) { fade += .022 * dt; matB.opacity = Math.min(1, fade); if (fade >= 1) { setA(fadeTo); shown = fadeTo; fadeTo = -1; matB.opacity = 0; matB.visible = false; } }
  var fl = (RM || endWall) ? 0 : Math.sin(t * 1.2) * .05, off = (portrait || endWall) ? 0 : .08;
  var mScale = endWall ? 0 : .2, mTilt = endWall ? 0 : .1, idle = (RM || endWall) ? 0 : Math.sin(t * .5) * .03 + Math.sin(t * 16) * wob * .12;
  arr.position.y = fl - off * visH; arr.scale.setScalar(cur.s);
  arr.rotation.set(cur.rx - my * mTilt, cur.ry + cur.spin + mx * mScale + idle, 0);
  if (stage !== 6) {
    arr.children.forEach(function (panel) {
      panel.position.x += (panel.userData.baseX - panel.position.x) * .2;
      panel.position.y += (panel.userData.baseY - panel.position.y) * .2;
      panel.position.z += (0 - panel.position.z) * .2;
      panel.scale.setScalar(1);
      panel.rotation.z *= .8;
    });
    $("gl").style.opacity = "1";
  }
  LAST.p = arr.position.y; LAST.s = cur.s; LAST.rx = arr.rotation.x; LAST.ry = arr.rotation.y;
  key.position.set(Math.sin(t * .35 + stage * 1.3) * 3.4 + mx * 2.5, 2.6 - my * 1.5, 5);
  if (!RM && (Math.abs(mx - prevMx) > .0005 || Math.abs(my - prevMy) > .0005)) {
    prevMx = mx; prevMy = my;
    SC.style.transform = "translate3d(" + (-mx * 12).toFixed(2) + "px," + (-my * 7).toFixed(2) + "px,0) scale(1.05)";
  }
  R.render(scene, camera);
  loopRaf = requestAnimationFrame(loop);
}
/* ---------- Cena de fundo: casa ao entardecer ---------- */
var SC = $("scene"), NS = "http://www.w3.org/2000/svg";
function roofColor(s) { var p = PAL[s], st = doc.style; st.setProperty("--rb", p.b); st.setProperty("--ra", p.a); }
(function () {
  var seed = 7; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  var st = $("stars"), i, c;
  for (i = 0; i < 70; i++) { c = document.createElementNS(NS, "circle"); c.setAttribute("cx", rnd() * 1600); c.setAttribute("cy", rnd() * 380); c.setAttribute("r", .6 + rnd() * 1.1); c.setAttribute("opacity", .25 + rnd() * .6); st.appendChild(c); }
  var g = $("rp"), a, b, q, sh;
  function xy(u, v) { return [-95 + u * 330 - v * 165, -272 + v * 80]; }
  function pt(u, v) { var p = xy(u, v); return p[0].toFixed(1) + "," + p[1].toFixed(1); }
  function poly(pts, fill, stroke, sw) {
    var e = document.createElementNS(NS, "polygon");
    e.setAttribute("points", pts);
    if (fill) e.setAttribute("fill", fill);
    if (stroke) { e.setAttribute("stroke", stroke); e.setAttribute("stroke-width", sw || "1"); e.setAttribute("stroke-linejoin", "round"); }
    return e;
  }
  // sombra suave da estrutura no telhado
  g.appendChild(poly(pt(-.02, .04) + " " + pt(1.03, .04) + " " + pt(1.03, 1.12) + " " + pt(-.02, 1.12), "rgba(3,8,24,.45)"));
  // trilhos de alumínio e pés de fixação (base e lateral)
  [1.03, .51].forEach(function (rv) {
    g.appendChild(poly(pt(-.03, rv - .015) + " " + pt(1.03, rv - .015) + " " + pt(1.03, rv + .02) + " " + pt(-.03, rv + .02), "url(#rail)", "rgba(30,45,75,.5)", ".6"));
  });
  [.04, .34, .66, .97].forEach(function (bu) {
    var bp = xy(bu, 1.03), foot = (bp[0] - 3).toFixed(1) + "," + (bp[1] + 1).toFixed(1) + " " + (bp[0] + 4).toFixed(1) + "," + (bp[1] + 1).toFixed(1) + " " + (bp[0] + 6).toFixed(1) + "," + (bp[1] + 9).toFixed(1) + " " + (bp[0] - 5).toFixed(1) + "," + (bp[1] + 9).toFixed(1);
    g.appendChild(poly(foot, "url(#rail)", "rgba(25,40,70,.6)", ".6"));
  });
  [.26, .66].forEach(function (bv) {
    var sp = xy(1.01, bv), br = sp[0].toFixed(1) + "," + (sp[1] - 2).toFixed(1) + " " + (sp[0] + 8).toFixed(1) + "," + (sp[1] + 2).toFixed(1) + " " + (sp[0] + 8).toFixed(1) + "," + (sp[1] + 8).toFixed(1) + " " + sp[0].toFixed(1) + "," + (sp[1] + 5).toFixed(1);
    g.appendChild(poly(br, "url(#rail)", "rgba(25,40,70,.6)", ".6"));
  });
  // 8 placas (4x2) com moldura metálica, células monocristalinas e brilho de vidro
  for (a = 0; a < 2; a++) for (b = 0; b < 4; b++) {
    var u0 = b / 4 + .01, u1 = (b + 1) / 4 - .01, v0 = a / 2 + .03, v1 = (a + 1) / 2 - .03;
    var fu0 = u0 - .005, fu1 = u1 + .005, fv0 = v0 - .018, fv1 = v1 + .018;
    // moldura externa de alumínio
    g.appendChild(poly(pt(fu0, fv0) + " " + pt(fu1, fv0) + " " + pt(fu1, fv1) + " " + pt(fu0, fv1), "url(#pframe)", "rgba(18,32,62,.7)", ".8"));
    // área ativa com cor dinâmica (url(#pn))
    var inner = pt(u0, v0) + " " + pt(u1, v0) + " " + pt(u1, v1) + " " + pt(u0, v1);
    g.appendChild(poly(inner, "url(#pn)", "#0b193d", ".9"));
    // grade interna de células (5x4)
    var grid = "", ci, cj;
    for (ci = 1; ci < 5; ci++) { var gu = u0 + (u1 - u0) * ci / 5; var pA = xy(gu, v0), pB = xy(gu, v1); grid += "M" + pA[0].toFixed(1) + " " + pA[1].toFixed(1) + "L" + pB[0].toFixed(1) + " " + pB[1].toFixed(1); }
    for (cj = 1; cj < 4; cj++) { var gv = v0 + (v1 - v0) * cj / 4; var pC = xy(u0, gv), pD = xy(u1, gv); grid += "M" + pC[0].toFixed(1) + " " + pC[1].toFixed(1) + "L" + pD[0].toFixed(1) + " " + pD[1].toFixed(1); }
    q = document.createElementNS(NS, "path");
    q.setAttribute("d", grid); q.setAttribute("stroke", "rgba(220,235,255,.42)"); q.setAttribute("stroke-width", ".6"); q.setAttribute("fill", "none");
    g.appendChild(q);
    // reflexo de vidro
    sh = poly(inner, "url(#pnglass)"); sh.setAttribute("pointer-events", "none");
    g.appendChild(sh);
  }
  // reflexos solares sutis na borda esquerda das placas
  [[.012, .035, 18], [.008, .94, 14]].forEach(function (gl) {
    var gp = xy(gl[0], gl[1]), c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", gp[0].toFixed(1)); c.setAttribute("cy", gp[1].toFixed(1)); c.setAttribute("r", gl[2]);
    c.setAttribute("fill", "url(#glint)"); c.setAttribute("pointer-events", "none");
    g.appendChild(c);
  });
  var hs = $("house");
  function place() { var p = doc.clientWidth <= doc.clientHeight; hs.setAttribute("transform", p ? "translate(800 820) scale(.56)" : "translate(1275 820) scale(.68)"); }
  place(); addEventListener("resize", place);
})();
try { init3d(); $("gl").addEventListener("webglcontextlost", function (ev) { ev.preventDefault(); R = null; $("gl").style.display = "none"; doc.classList.add("no3d"); }); } catch (e) { console.error("WebGL indisponível", e); doc.classList.add("no3d"); }
var busy = 0;
var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
function ico(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }
function bars(n) { var h = [6, 10, 14, 18], o = ""; for (var i = 0; i < 4; i++) o += '<path d="M' + (5.5 + i * 4.3) + ' 20v-' + h[i] + '"' + (i < n ? '' : ' opacity=".28"') + '/>'; return ico(o); }
var ICON = {
  sun: ico('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>'),
  wrench: ico('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'),
  plus: ico('<path d="M3 5h12v8H3zM9 5v8M3 9h12M18 14v6M15 17h6"/>'),
  spark: ico('<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'),
  down: ico('<path d="M3 7l6 6 4-4 8 8M21 11v6h-6"/>'),
  bat: ico('<path d="M3 8h15v8H3zM21 11v2M7 10v4M11 10v4"/>'),
  check: ico('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'),
  bld: ico('<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h2M8 12h2M8 16h2"/>'),
  stop: ico('<path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0"/>'),
  quote: ico('<path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6"/>'),
  home: ico('<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>'),
  store: ico('<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 1.7 1.3 3 2.7 3S9.3 10.7 9.3 9c0 1.7 1.3 3 2.7 3s2.7-1.3 2.7-3c0 1.7 1.3 3 2.7 3S20 10.7 20 9M10 20v-5h4v5"/>'),
  sprout: ico('<path d="M12 21v-9M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5z"/>'),
  barro: ico('<path d="M3 11l9-6 9 6M3 16l9-6 9 6M3 21l9-6 9 6"/>'),
  eternit: ico('<path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>'),
  metal: ico('<path d="M4 6h16v12H4zM8 6v12M12 6v12M16 6v12"/>'),
  calh: ico('<path d="M3 10l9-5 9 5M5 10v9h14v-9M5 14h14"/>'),
  laje: ico('<path d="M3 8h18v4H3zM6 12v8M18 12v8"/>'),
  solo: ico('<path d="M5 14l3-8h11l-3 8zM12 14v5M8 19h8"/>'),
  bars1: bars(1), bars2: bars(2), bars3: bars(3), bars4: bars(4),
  help: ico('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.6a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.7M12 17v.01"/>')
};

(function () {
  var toggle = $("themeToggle"), label = $("themeLabel"), saved = localStorage.getItem("solar-theme");
  function apply(theme, save) {
    var light = theme === "light";
    document.body.dataset.theme = light ? "light" : "dark";
    toggle.setAttribute("aria-label", light ? "Ativar modo escuro" : "Ativar modo claro");
    toggle.setAttribute("title", light ? "Modo escuro" : "Modo claro");
    label.textContent = light ? "Escuro" : "Claro";
    document.querySelector('meta[name="theme-color"]').setAttribute("content", light ? "#dceaf6" : "#041030");
    if (save) localStorage.setItem("solar-theme", light ? "light" : "dark");
  }
  apply(saved === "dark" ? "dark" : "light", false);
  toggle.addEventListener("click", function () {
    apply(document.body.dataset.theme === "light" ? "dark" : "light", true);
  });
})();

addEventListener("keydown", function (e) {
  if (ans.length >= tot() || e.ctrlKey || e.metaKey || e.altKey) return;
  var k = parseInt(e.key, 10), bs = document.querySelectorAll(".opt");
  if (k >= 1 && k <= bs.length) bs[k - 1].click();
});
render(); loopRaf = requestAnimationFrame(loop);

(function () {
  var intro = $("intro"), ilogo = $("introLogo"), target = document.querySelector(".logo img");
  if (!intro || !ilogo || !target) return;
  if (RM) { intro.remove(); return; }
  document.body.classList.add("intro-active");
  function launch() {
    var from = ilogo.getBoundingClientRect(), to = target.getBoundingClientRect();
    var tx = (to.left + to.width / 2) - (from.left + from.width / 2);
    var ty = (to.top + to.height / 2) - (from.top + from.height / 2);
    var ts = from.width ? (to.width / from.width) : .35;
    ilogo.style.setProperty("--tx", tx.toFixed(1) + "px");
    ilogo.style.setProperty("--ty", ty.toFixed(1) + "px");
    ilogo.style.setProperty("--ts", ts.toFixed(4));
    document.body.classList.add("intro-go");
    setTimeout(function () {
      document.body.classList.remove("intro-active", "intro-go");
      intro.remove();
    }, 650);
  }
  setTimeout(function () {
    if (document.fonts && document.fonts.ready) requestAnimationFrame(launch);
    else launch();
  }, 900);
})();
