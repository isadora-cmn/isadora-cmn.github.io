/* Portfólio da Isadora · isadora.exe */
(function () {
"use strict";
var h = preact.h;

class Component extends preact.Component {
  constructor(p) {
    super(p);
    this.state = Object.assign({}, this.state || {}, {
      theme: null, lang: null, running: false, over: false, snake: [{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }], food: { x: 15, y: 7 }, score: 0, best: 0, ask: -1, sayw: null, sayt: null, showAll: false,
      w: { x: 73, y: 3.2, face: -1, mode: 'sit', dur: 0 },
      t: { x: 66, y: 21, face: 1, mode: 'nap', dur: 0 }
    });
    this.K = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123457789Z:=*+-<>';
    var WORDS = ['PYTHON', 'ISIS', 'SQL', 'イサドラ', 'LOKI', 'IA', 'サクラ', 'DADOS', 'LLM', '♡♡♡'];
    var s = 11;
    var r = function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    var K = this.K, n = 30, wi = 0;
    this.cols = [];
    for (var i = 0; i < n; i++) {
      var isWord = (i % 3 === 1) && wi < WORDS.length;
      var chars = [];
      if (isWord) chars = WORDS[wi++].split('');
      else { var len = 10 + Math.floor(r() * 12); for (var j = 0; j < len; j++) chars.push(K.charAt(Math.floor(r() * K.length))); }
      this.cols.push({ word: isWord, chars: chars, left: (i * (100 / n) + r() * 1.5).toFixed(2) + '%', dur: (isWord ? 10 + r() * 6 : 5 + r() * 8).toFixed(1) + 's', delay: '-' + (r() * 14).toFixed(1) + 's' });
    }
    this.petals = [];
    for (var q = 0; q < 26; q++) {
      var pd = 24 + r() * 20;
      this.petals.push({ left: (r() * 98).toFixed(1) + '%', top: (r() * 98).toFixed(1) + '%', dur: pd.toFixed(1) + 's', delay: '-' + (r() * pd).toFixed(1) + 's', sway: (3 + r() * 3).toFixed(1) + 's', swayDelay: '-' + (r() * 4).toFixed(1) + 's', size: Math.round(11 + r() * 10), rot: Math.round(r() * 360) + 'deg' });
    }
    var me = this;
    this.setRoot = function (el) { me.rootEl = el; };
    this.setGame = function (el) { me.gameEl = el; };
    this.setBoard = function (el) { me.boardEl = el; };
    this.GW = 22; this.GH = 14;
    this.dir = { x: 1, y: 0 }; this.queue = [];
    this.I18N = {"pt": {"t0": "Seções", "t1": "jogo", "t2": "projetos", "t3": "história", "t4": "contato", "t5": "> código + dados + IA", "t6": "Ex-analista de dados, hoje AI Developer Intern no Mercado Eletrônico. Construo coisas com IA e automação, sob a supervisão rigorosa de um gato branco e uma gata tigrada.", "t7": "jogar snake.exe", "t8": "ver projetos", "t9": "baixar CV", "t10": "perfil.exe", "t11": "Isadora sorrindo", "t12": "classe", "t13": "Dados & IA", "t14": "guilda", "t15": "missão", "t16": "virar AI Engineer", "t17": "Univesp · Ciência de Dados", "t18": "SENAI · Desenvolvimento de Sistemas", "t19": "A Isis está caçando bugs. Use as setas do teclado (ou W, A, S, D, ou os botões) pra guiar ela. Cada bug que ela come libera uma skill do meu currículo e deixa a fila de flores maior. Só não deixa ela morder o próprio rabo!", "t20": "Tabuleiro da cobra: use as setas para guiar a Isis", "t21": "tamanho", "t22": "recorde", "t23": "Para cima", "t24": "Para a esquerda", "t25": "Para baixo", "t26": "Para a direita", "t27": "skills liberadas:", "t28": "// 02 · projetos.exe", "t29": "Coisas que eu construí", "t30": "Tela inicial do ProcureRisk: compras públicas mais seguras, rápidas e inteligentes", "t31": "preço · frete · prazo via IA", "t32": "com Alessandra Vaz · Ada", "t33": "Une duas ideias: a Cotação Certa compara o custo real das propostas por e-mail, e o ProcureRisk mede o risco de atraso e indica quem aprova. A Cota, agente de IA (Qwen via Ollama), lê as propostas; o Nexus liga cada número à origem e o Chronos conta a história da compra. Um robô automático coleta dados públicos reais do Compras.gov.br e da Receita.", "t34": "Agentes de IA", "t35": "API do Compras.gov.br", "t36": "abrir online →", "t37": "Painel do FlowStock com o ranking de prioridade de expedição", "t38": "no ar no Render", "t39": "projeto integrador em grupo · Ada", "t40": "API com tela web para a expedição de uma indústria: decide qual material sai primeiro pela urgência e pelos dias de espera, e escolhe um veículo que aguente o peso e o volume.", "t41": "IA Generativa", "t42": "Diagrama de arquitetura na AWS: upload de música pelo EC2, salvo no S3 e processado por Lambda", "t43": "5 desafios na nuvem", "t44": "Minha jornada em computação em nuvem: instâncias EC2, workflows com Step Functions, infraestrutura como código com CloudFormation e automações com Lambda e S3. Tudo documentado num \"Oráculo\" inspirado em Matrix.", "t45": "ver no GitHub →", "t46": "Mais projetos no meu GitHub", "t47": "// 03 · certificados", "t48": "Certificados", "t49": "// 04 · historia.log", "t50": "Minha história até aqui", "t51": "historia.log", "t52": "Técnico em Desenvolvimento de Sistemas", "t53": "Ensino técnico no SENAI.", "t54": "Ciência de Dados na Univesp", "t55": "Graduação em andamento.", "t56": "[out 2025 - abr 2026]", "t57": "Analista de dados na Datime", "t58": "7 meses de análise de dados, SQL e dashboards para apoiar as decisões do negócio.", "t59": "Aprovada no Coding Tank (Ada)", "t60": "Semana imersiva de lógica de programação da Ada Tech, a etapa final do processo seletivo da formação.", "t61": "[dez 2026]", "t62": "AI Developer Intern no Mercado Eletrônico", "t63": "Foco em IA e automação.", "t64": "Próxima fase", "t65": "Contribuir com open source, lançar projetos de IA meus e chegar em AI Engineer.", "t66": "isadora@sakura:~$ carregando o próximo capítulo", "t67": "Loki, gato branco de olhos azuis, olhando pra câmera", "t68": "Isis, gata tigrada de coleira rosa, sentada na mesa", "t69": "Loki e Isis: revisores oficiais de código. os dois estão soltos por esta página.", "t70": "Pergunta pra minha IA", "t71": "Oi! Eu sou a Neko, a IA da Isadora. Escolhe uma pergunta aí embaixo que eu conto tudo.", "t72": "isadora@sakura:~$ ping isadora --contato", "t73": "Bora conversar?", "t74": "Vagas, projetos de IA, open source ou fotos de gato: tudo é bem-vindo.", "t75": "isadora.exe · feito com gatinhos, código, dados e IA", "t76": "Loki, o gato branco: clique pra ver o nome", "t77": "Isis, a gata tigrada: clique pra ver o nome"}, "en": {"t0": "Sections", "t1": "game", "t2": "projects", "t3": "story", "t4": "contact", "t5": "> code + data + AI", "t6": "Former data analyst, now an AI Developer Intern at Mercado Eletrônico. I build things with AI and automation, under the strict supervision of a white cat and a tabby cat.", "t7": "play snake.exe", "t8": "see projects", "t9": "download CV", "t10": "profile.exe", "t11": "Isadora smiling", "t12": "class", "t13": "Data & AI", "t14": "guild", "t15": "quest", "t16": "become an AI Engineer", "t17": "Univesp · Data Science", "t18": "SENAI · Systems Development", "t19": "Isis is hunting bugs. Use the arrow keys (or W, A, S, D, or the buttons) to guide her. Every bug she eats unlocks a skill from my résumé and makes her trail of flowers longer. Just don't let her bite her own tail!", "t20": "Snake board: use the arrow keys to guide Isis", "t21": "length", "t22": "best", "t23": "Up", "t24": "Left", "t25": "Down", "t26": "Right", "t27": "skills unlocked:", "t28": "// 02 · projects.exe", "t29": "Things I built", "t30": "ProcureRisk home page: safer, faster and smarter public procurement", "t31": "price · shipping · lead time via AI", "t32": "with Alessandra Vaz · Ada", "t33": "Two ideas in one: Cotação Certa compares the real cost of the supplier quotes that arrive by email, and ProcureRisk measures the risk of delays and shows who needs to approve. Cota, an AI agent (Qwen via Ollama), reads the quotes; Nexus links every number to its source and Chronos tells the story of each purchase. An automated bot collects real public data from Compras.gov.br and the Brazilian Federal Revenue.", "t34": "AI Agents", "t35": "Compras.gov.br API", "t36": "open live →", "t37": "FlowStock dashboard with the shipping priority ranking", "t38": "live on Render", "t39": "group capstone project · Ada", "t40": "API with a web interface for a factory's shipping area: it decides which material goes out first based on urgency and days waiting, and picks a vehicle that can handle the weight and volume.", "t41": "Generative AI", "t42": "AWS architecture diagram: music uploaded through EC2, saved to S3 and processed by Lambda", "t43": "5 cloud challenges", "t44": "My cloud computing journey: EC2 instances, workflows with Step Functions, infrastructure as code with CloudFormation and automations with Lambda and S3. All documented in a Matrix-inspired \"Oracle\".", "t45": "see on GitHub →", "t46": "More projects on my GitHub", "t47": "// 03 · certificates", "t48": "Certificates", "t49": "// 04 · history.log", "t50": "My story so far", "t51": "history.log", "t52": "Technical degree in Systems Development", "t53": "Technical high school program at SENAI.", "t54": "Data Science at Univesp", "t55": "Bachelor's degree in progress.", "t56": "[oct 2025 - apr 2026]", "t57": "Data Analyst at Datime", "t58": "7 months of data analysis, SQL and dashboards to support business decisions.", "t59": "Passed Coding Tank (Ada)", "t60": "An immersive week of programming logic at Ada Tech, the final stage of the program's selection process.", "t61": "[dec 2026]", "t62": "AI Developer Intern at Mercado Eletrônico", "t63": "Focused on AI and automation.", "t64": "Next level", "t65": "Contribute to open source, launch my own AI projects and become an AI Engineer.", "t66": "isadora@sakura:~$ loading the next chapter", "t67": "Loki, a white cat with blue eyes, looking at the camera", "t68": "Isis, a tabby cat with a pink collar, sitting on a table", "t69": "Loki and Isis: official code reviewers. both are roaming around this page.", "t70": "Ask my AI", "t71": "Hi! I'm Neko, Isadora's AI. Pick a question below and I'll tell you everything.", "t72": "isadora@sakura:~$ ping isadora --contact", "t73": "Let's talk?", "t74": "Jobs, AI projects, open source or cat pictures: everything is welcome.", "t75": "isadora.exe · made with cats, code, data and AI", "t76": "Loki, the white cat: click to see his name", "t77": "Isis, the tabby cat: click to see her name"}};
    this.CERTS = [{"file": "openai", "url": "https://oaiacademy.credential.net/8436681d-38e8-4149-bd52-5d7a76ffa44a", "pt": {"title": "AI Foundations", "issuer": "OpenAI", "date": "out 2026", "desc": "Fundamentos de IA e de LLMs e escrita de prompts.", "tags": "LLMs · Prompts"}, "en": {"title": "AI Foundations", "issuer": "OpenAI", "date": "oct 2026", "desc": "AI and LLM fundamentals and prompt writing.", "tags": "LLMs · Prompts"}}, {"file": "dsa", "url": "https://mycourse.app/HZde9IbvahIPCrgO9", "pt": {"title": "Data Science e Inteligência Artificial", "issuer": "Data Science Academy", "date": "out 2026", "desc": "Estatística, ciclo de vida de projetos de dados, Machine Learning, MLOps, LLMs e RAG.", "tags": "Machine Learning · MLOps · RAG"}, "en": {"title": "Data Science and Artificial Intelligence", "issuer": "Data Science Academy", "date": "oct 2026", "desc": "Statistics, the data project lifecycle, Machine Learning, MLOps, LLMs and RAG.", "tags": "Machine Learning · MLOps · RAG"}}, {"file": "b3", "url": "https://empower.vision/certificado", "pt": {"title": "Webinar de Data Storytelling | B3", "issuer": "Empower", "date": "out 2026", "desc": "Convidada pelo time de Growth da B3: dados ligados à estratégia, OKRs e dashboards para tomar decisões.", "tags": "Data Storytelling · Dashboards"}, "en": {"title": "Data Storytelling Webinar | B3", "issuer": "Empower", "date": "oct 2026", "desc": "Invited by B3's Growth team: data linked to strategy, OKRs and decision-ready dashboards.", "tags": "Data Storytelling · Dashboards"}}, {"file": "aws", "url": "https://hermes.dio.me/certificates/cover/OBENRGK9.jpg", "pt": {"title": "Santander Code Girls AWS 2025", "issuer": "DIO + Santander", "date": "out 2025", "desc": "40 horas de AWS: EC2, S3, Lambda, RDS, CloudFormation e CloudWatch.", "tags": "AWS · Cloud"}, "en": {"title": "Santander Code Girls AWS 2025", "issuer": "DIO + Santander", "date": "oct 2025", "desc": "40 hours of AWS: EC2, S3, Lambda, RDS, CloudFormation and CloudWatch.", "tags": "AWS · Cloud"}}, {"file": "dotnet", "url": "https://www.dio.me/certificate/VAGR2YPJ/share", "pt": {"title": "GFT Start .NET", "issuer": "DIO + GFT", "date": "ago 2025", "desc": "65 horas de C# e .NET: POO, APIs, bancos de dados e Azure.", "tags": "C# · .NET · Azure"}, "en": {"title": "GFT Start .NET", "issuer": "DIO + GFT", "date": "aug 2025", "desc": "65 hours of C# and .NET: OOP, APIs, databases and Azure.", "tags": "C# · .NET · Azure"}}, {"file": "programaria", "url": "https://euprogramo.thinkific.com/certificates/u5103nelk0", "pt": {"title": "IA Generativa", "issuer": "PrograMaria", "date": "jul 2025", "desc": "Imersão em IA generativa: aplicações no mercado, ética e uso responsável.", "tags": "IA Generativa · GitHub Copilot"}, "en": {"title": "Generative AI", "issuer": "PrograMaria", "date": "jul 2025", "desc": "Generative AI immersion: real-world uses, ethics and responsible use.", "tags": "Generative AI · GitHub Copilot"}}];
    this.timers = {};
    this.sayTimers = {};
  }
  componentDidMount() {
    var self = this;
    this.mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    this.reduce = !!(this.mq && this.mq.matches);
    this.onMq = function () {
      self.reduce = self.mq.matches;
      if (self.reduce) { self.pauseLife(); self.setState({ w: Object.assign({}, self.state.w, { mode: 'sit' }), t: Object.assign({}, self.state.t, { mode: 'sit' }) }); }
      else self.startLife();
    };
    if (this.mq && this.mq.addEventListener) this.mq.addEventListener('change', this.onMq);
    if (!this.reduce) this.startLife();
    this.chatter();
    this.onWinKey = function (e) { self.key(e); };
    window.addEventListener('keydown', this.onWinKey);
  }
  componentWillUnmount() {
    window.removeEventListener('keydown', this.onWinKey);
    this.pauseLife(); this.stop(); clearTimeout(this.chatT); clearTimeout(this.sayTimers.w); clearTimeout(this.sayTimers.t);
    if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq);
  }
  startLife() {
    var self = this;
    this.pauseLife();
    this.rainT = setInterval(function () { self.tickRain(); }, 200);
    this.plan('w', 1500);
    this.plan('t', 4500);
  }
  pauseLife() { clearInterval(this.rainT); clearTimeout(this.timers.w); clearTimeout(this.timers.t); }
  tickRain() {
    if (this.state.running) return;
    var K = this.K;
    for (var m = 0; m < 16; m++) {
      var c = this.cols[Math.floor(Math.random() * this.cols.length)];
      if (c.word) continue;
      var idx = Math.random() < 0.4 ? c.chars.length - 1 : Math.floor(Math.random() * c.chars.length);
      c.chars[idx] = K.charAt(Math.floor(Math.random() * K.length));
    }
    this.forceUpdate();
  }
  plan(k, wait) { var self = this; clearTimeout(this.timers[k]); this.timers[k] = setTimeout(function () { self.wander(k); }, wait); }
  zone() {
    var r = this.rootEl, g = this.gameEl;
    if (!r || !g || !r.getBoundingClientRect) return null;
    var rr = r.getBoundingClientRect(), gr = g.getBoundingClientRect();
    if (!rr.width || !rr.height) return null;
    var s = rr.width / (r.offsetWidth || rr.width);
    var cw = 120 * s, ch = 90 * s, m = 24 * s;
    return { x1: (gr.left - rr.left - cw - m) / rr.width * 100, x2: (gr.right - rr.left + m) / rr.width * 100, y1: (gr.top - rr.top - ch - m) / rr.height * 100, y2: (gr.bottom - rr.top + m) / rr.height * 100 };
  }
  inZone(x, y, z) { return !!z && x > z.x1 && x < z.x2 && y > z.y1 && y < z.y2; }
  wander(k) {
    var self = this, c = this.state[k], z = this.zone(), nx = c.x, ny = c.y, ok = false, vr = null, re0 = this.rootEl;
    if (re0 && re0.getBoundingClientRect && window.innerHeight) {
      var bb = re0.getBoundingClientRect();
      if (bb.height) vr = { t: Math.max(0, -bb.top / bb.height * 100), b: Math.min(97, (window.innerHeight - bb.top) / bb.height * 100) };
    }
    var follow = vr && (vr.b - vr.t) < 60 && (c.y < vr.t - 1 || c.y > vr.b - 3) && Math.random() < 0.75;
    for (var tries = 0; !ok && tries < 30; tries++) {
      nx = Math.max(1, Math.min(93, c.x + (Math.random() * 56 - 28)));
      ny = follow ? Math.max(2.2, vr.t + 1 + Math.random() * Math.max(1, vr.b - vr.t - 5)) : Math.max(2.2, Math.min(97, c.y + (Math.random() * 14 - 7)));
      ok = !this.inZone(nx, ny, z);
    }
    if (!ok) { ny = z.y1 - 0.5 > 2.2 ? z.y1 - 0.5 : Math.min(97, z.y2 + 0.5); }
    var re = this.rootEl, W = (re && re.offsetWidth) || 1440, H = (re && re.offsetHeight) || 4300;
    var px = Math.sqrt(Math.pow((nx - c.x) * W / 100, 2) + Math.pow((ny - c.y) * H / 100, 2));
    var d = Math.max(1.6, Math.min(14, px / 85));
    var o = {};
    o[k] = { x: nx, y: ny, face: nx >= c.x ? 1 : -1, mode: 'walk', dur: d };
    this.setState(o);
    this.timers[k] = setTimeout(function () {
      var s = {};
      s[k] = Object.assign({}, self.state[k], { mode: Math.random() < 0.3 ? 'nap' : 'sit' });
      self.setState(s);
      self.plan(k, 2500 + Math.random() * 5000);
    }, d * 1000);
  }
  stop() { clearTimeout(this.snakeT); this.snakeT = null; }
  randFree(sn) {
    var W = this.GW, H = this.GH, p;
    do { p = { x: Math.floor(Math.random() * W), y: Math.floor(Math.random() * H) }; }
    while (sn.some(function (q) { return q.x === p.x && q.y === p.y; }));
    return p;
  }
  start() {
    var sn = [{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }];
    this.dir = { x: 1, y: 0 }; this.queue = [];
    this.setState({ running: true, over: false, snake: sn, food: this.randFree(sn), score: 0 });
    if (this.boardEl && this.boardEl.focus) { try { this.boardEl.focus({ preventScroll: true }); } catch (e) { this.boardEl.focus(); } }
    this.loop();
  }
  loop() {
    var self = this;
    clearTimeout(this.snakeT);
    this.snakeT = setTimeout(function () { self.step(); if (self.state.running) self.loop(); }, Math.max(80, 160 - this.state.score * 4));
  }
  step() {
    var W = this.GW, H = this.GH, st = this.state;
    if (!st.running) return;
    if (this.queue.length) this.dir = this.queue.shift();
    var d = this.dir, h = st.snake[0];
    var nh = { x: (h.x + d.x + W) % W, y: (h.y + d.y + H) % H };
    var eat = nh.x === st.food.x && nh.y === st.food.y;
    var body = eat ? st.snake : st.snake.slice(0, -1);
    if (body.some(function (q) { return q.x === nh.x && q.y === nh.y; })) {
      this.stop();
      this.setState({ running: false, over: true, best: Math.max(st.best, st.score) });
      return;
    }
    var ns = [nh].concat(body), o = { snake: ns };
    if (eat) { o.score = st.score + 1; o.food = this.randFree(ns); }
    this.setState(o);
  }
  turn(dx, dy) {
    var q = this.queue, last = q.length ? q[q.length - 1] : this.dir;
    if ((last.x === dx && last.y === dy) || (last.x === -dx && last.y === -dy)) return;
    if (q.length < 3) q.push({ x: dx, y: dy });
  }
  key(e) {
    var k = e.key, t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (!this.state.running) {
      if ((k === ' ' || k === 'Enter') && t === this.boardEl) { e.preventDefault(); this.start(); }
      return;
    }
    var m = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0] };
    if (m[k]) { e.preventDefault(); this.turn(m[k][0], m[k][1]); }
    else if (k === ' ') e.preventDefault();
  }
  say(k, text, kind, ms) {
    var self = this, o = {};
    clearTimeout(this.sayTimers[k]);
    o['say' + k] = text ? { text: text, kind: kind } : null;
    this.setState(o);
    if (text && ms) this.sayTimers[k] = setTimeout(function () { var c = {}; c['say' + k] = null; self.setState(c); }, ms);
  }
  chatter() {
    var self = this;
    clearTimeout(this.chatT);
    this.chatT = setTimeout(function () {
      var k = Math.random() < 0.5 ? 'w' : 't';
      var lines = ['miau!', 'miau!', 'miau? ♡', 'mrrp!'];
      if (!self.state['say' + k]) self.say(k, lines[Math.floor(Math.random() * lines.length)], 'talk', 1800);
      self.chatter();
    }, 6000 + Math.random() * 8000);
  }
  renderVals() {
    var self = this, st = this.state;
    var theme = st.theme || this.props.theme || 'cute';
    var cute = theme === 'cute';
    var EN = st.lang === 'en';
    var T = Object.assign({}, this.I18N.pt, EN ? this.I18N.en : {});
    var SK = ['Python', 'SQL', 'JavaScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Power BI', 'C# / .NET', 'AWS', 'Agentes de IA', 'RAG', 'Ollama', 'Playwright', 'GitHub Actions', 'Git'];
    if (EN) SK = SK.map(function (n) { return n === 'Agentes de IA' ? 'AI Agents' : n; });
    var unlocked = Math.min(SK.length, st.score);
    var asks = EN ? [
      { q: 'What do you do?', a: "I'm an AI Developer Intern at Mercado Eletrônico, focused on AI and automation. Before that, I was a data analyst at Datime." },
      { q: 'Tell me about a project', a: "ProcureRisk | Cotação Certa, which I built together with Alessandra Vaz. Cotação Certa compares the real cost of the quotes that arrive by email, and ProcureRisk measures the risk of delays and shows who needs to approve. Cota, our AI agent, reads the quotes. It's live: just open it from the projects card!" },
      { q: 'Who are the cats?', a: "Loki, a white cat with blue eyes, and Isis, a tabby cat. They're both walking around this page right now: click on them!" },
      { q: 'What about AWS?', a: 'I did the Santander Code Girls 2025 bootcamp: EC2, Step Functions, CloudFormation and automations with Lambda and S3. I documented everything in a repository with a Matrix-inspired Oracle, and the certificates are right up there.' },
      { q: "What's next?", a: 'Becoming an AI Engineer. In 2027 I want to contribute to open source and launch my own AI projects.' }
    ] : [
      { q: 'No que você trabalha?', a: 'Sou AI Developer Intern no Mercado Eletrônico, com foco em IA e automação. Antes disso, fui analista de dados na Datime.' },
      { q: 'Me conta de um projeto', a: 'O ProcureRisk | Cotação Certa, que fiz junto com a Alessandra Vaz. A Cotação Certa compara o custo real das propostas que chegam por e-mail, e o ProcureRisk mede o risco de atraso e indica quem aprova. A Cota, nossa agente de IA, lê as propostas. Ele está no ar, é só abrir pelo card de projetos!' },
      { q: 'Quem são os gatinhos?', a: 'O Loki, um gato branco de olhos azuis, e a Isis, uma gata tigrada. Os dois estão andando por esta página agora mesmo: clica neles!' },
      { q: 'E a AWS?', a: 'Fiz o Bootcamp Santander Code Girls 2025: EC2, Step Functions, CloudFormation e automações com Lambda e S3. Documentei tudo num repositório com um Oráculo inspirado em Matrix, e os certificados estão ali em cima.' },
      { q: 'Qual é o próximo passo?', a: 'Virar AI Engineer. Em 2027 quero contribuir com open source e lançar projetos de IA meus.' }
    ];
    var status = EN
      ? (st.running ? 'Go! Guide Isis to the bugs.' : (st.over ? 'Game over! Isis ate ' + st.score + (st.score === 1 ? ' bug' : ' bugs') + ' and unlocked ' + unlocked + ' of ' + SK.length + ' skills. Loki approves ♡' : 'Press play to start.'))
      : (st.running ? 'Valendo! Guie a Isis até os bugs.' : (st.over ? 'Fim! A Isis comeu ' + st.score + (st.score === 1 ? ' bug' : ' bugs') + ' e liberou ' + unlocked + ' de ' + SK.length + ' skills. O Loki aprova ♡' : 'Aperta jogar pra começar.'));
    var GW = this.GW, GH = this.GH, nseg = st.snake.length;
    var names = { w: 'Loki', t: 'Isis' };
    var cv = function (c, key) {
      var b = st['say' + key];
      return {
        left: c.x.toFixed(2) + '%', top: c.y.toFixed(2) + '%', dur: c.dur.toFixed(2) + 's',
        face: 'scaleX(' + c.face + ')', walk: c.mode === 'walk', still: c.mode !== 'walk', nap: c.mode === 'nap' && !b,
        talk: !!b && b.kind !== 'name', tag: !!b && b.kind === 'name', text: b ? b.text : '',
        cls: b && b.kind === 'name' ? 'cat hop' : 'cat',
        click: function () { self.say(key, names[key] + ' ♡', 'name', 2400); },
        enter: function () { var cur = self.state['say' + key]; if (!cur || cur.kind !== 'name') self.say(key, 'prrr ♡', 'purr', 0); },
        leave: function () { var cur = self.state['say' + key]; if (cur && cur.kind === 'purr') self.say(key, '', '', 0); }
      };
    };
    return {
      themeClass: 'pf t-' + theme,
      themeLabel: EN ? (cute ? 'night mode' : 'day mode') : (cute ? 'modo noite' : 'modo dia'),
      T: T,
      isPT: !EN, isEN: EN,
      langAria: EN ? 'Mudar para português' : 'Switch to English',
      toggleLang: function () { self.setState({ lang: EN ? 'pt' : 'en' }); },
      certs: this.CERTS.map(function (c) { var d = EN ? c.en : c.pt; return { file: c.file, url: c.url, title: d.title, issuer: d.issuer, date: d.date, desc: d.desc, tags: d.tags, link: EN ? 'see credential →' : 'ver credencial →' }; }),
      isCute: cute,
      isDark: !cute,
      petals: this.petals,
      setRoot: this.setRoot,
      setGame: this.setGame,
      toggleTheme: function () { self.setState({ theme: cute ? 'cyber' : 'cute' }); },
      cols: this.cols.map(function (c) {
        return {
          trail: c.chars.slice(0, -1).join('\n'), head: c.chars[c.chars.length - 1],
          left: c.left, dur: c.dur, delay: c.delay,
          flip: c.word ? 'none' : 'scaleX(-1)',
          op: c.word ? '0.9' : '0.55',
          color: c.word ? 'var(--acc)' : 'var(--rain)',
          headColor: c.word ? 'var(--acc)' : 'var(--head)'
        };
      }),
      setBoard: this.setBoard,
      cw: (100 / GW).toFixed(4) + '%', ch: (100 / GH).toFixed(4) + '%',
      fl: (st.food.x * 100 / GW).toFixed(4) + '%', ft: (st.food.y * 100 / GH).toFixed(4) + '%',
      segs: st.snake.map(function (p, i) {
        return { l: (p.x * 100 / GW).toFixed(4) + '%', t: (p.y * 100 / GH).toFixed(4) + '%', z: nseg - i, head: i === 0, flower: i > 0 && i % 3 === 0, dot: i > 0 && i % 3 !== 0 };
      }),
      score: st.score, size: nseg, best: Math.max(st.best, st.score),
      showOverlay: !st.running,
      overlayTitle: EN ? (st.over ? 'Game over! Isis ate ' + st.score + (st.score === 1 ? ' bug.' : ' bugs.') : 'Isis is hungry for bugs') : (st.over ? 'Fim! A Isis comeu ' + st.score + (st.score === 1 ? ' bug.' : ' bugs.') : 'A Isis está com fome de bugs'),
      playLabel: EN ? (st.over ? 'play again' : 'play') : (st.over ? 'jogar de novo' : 'jogar'),
      start: function () { self.start(); },
      up: function () { self.turn(0, -1); }, down: function () { self.turn(0, 1); },
      left: function () { self.turn(-1, 0); }, right: function () { self.turn(1, 0); },
      status: status,
      skills: SK.map(function (n, i) { var on = st.showAll || i < unlocked; return { n: n, on: on, off: !on }; }),
      allLabel: EN ? (st.showAll ? 'hide' : 'show all') : (st.showAll ? 'esconder' : 'ver todas'),
      toggleAll: function () { self.setState({ showAll: !self.state.showAll }); },
      unlocked: unlocked,
      total: SK.length,
      asks: asks.map(function (a, i) { return { q: a.q, pressed: st.ask === i ? 'true' : 'false', pick: function () { self.setState({ ask: i }); } }; }),
      hasAnswer: st.ask >= 0,
      question: st.ask >= 0 ? asks[st.ask].q : '',
      answer: st.ask >= 0 ? asks[st.ask].a : '',
      w: cv(st.w, 'w'),
      t: cv(st.t, 't'),
    };
  }
  render() {
    var v = this.renderVals();
    return h("div", {"class": (v.themeClass), "ref": (v.setRoot)},
    h("header", {"style": "max-width:1200px;margin:0 auto;padding:20px 24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px"},
      h("a", {"href": "#topo", "class": "pix", "style": "display:inline-flex;align-items:center;gap:8px;font-size:32px;color:var(--ink);text-decoration:none"},
        h("svg", {"aria-hidden": "true", "width": "28", "height": "28", "viewBox": "-15 -15 30 30"},
          h("use", {"href": "#sk-fl"})),
        h("span", null,
          "isadora",
          h("span", {"style": "color:var(--acc)"},
            ".exe"))),
      h("nav", {"aria-label": (v.T.t0), "style": "display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:15px"},
        h("a", {"href": "#jogo"},
          (v.T.t1)),
        h("a", {"href": "#projetos"},
          (v.T.t2)),
        h("a", {"href": "#historia"},
          (v.T.t3)),
        h("a", {"href": "#bot"},
          "neko.ai"),
        h("a", {"href": "#contato"},
          (v.T.t4)),
        h("span", {"style": "display:inline-flex;align-items:center;gap:8px;margin-left:12px;padding-left:16px;border-left:2px solid var(--line)"},
          h("button", {"type": "button", "class": "btn", "onClick": (v.toggleLang), "aria-label": (v.langAria), "title": (v.langAria), "style": "width:44px;padding:0;justify-content:center"},
            (v.isPT) ? [h("svg", {"width": "26", "height": "18", "viewBox": "0 0 30 20", "aria-hidden": "true", "style": "display:block;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.3)"},
                h("rect", {"width": "30", "height": "20", "fill": "#FFFFFF"}),
                h("g", {"fill": "#B22234"},
                  h("rect", {"y": "0.00", "width": "30", "height": "1.54"}),
                  h("rect", {"y": "3.08", "width": "30", "height": "1.54"}),
                  h("rect", {"y": "6.15", "width": "30", "height": "1.54"}),
                  h("rect", {"y": "9.23", "width": "30", "height": "1.54"}),
                  h("rect", {"y": "12.31", "width": "30", "height": "1.54"}),
                  h("rect", {"y": "15.38", "width": "30", "height": "1.54"}),
                  h("rect", {"y": "18.46", "width": "30", "height": "1.54"})),
                h("rect", {"width": "13", "height": "10.77", "fill": "#3C3B6E"}),
                h("g", {"fill": "#FFFFFF"},
                  h("circle", {"cx": "2.0", "cy": "2.0", "r": ".6"}),
                  h("circle", {"cx": "5.0", "cy": "2.0", "r": ".6"}),
                  h("circle", {"cx": "8.0", "cy": "2.0", "r": ".6"}),
                  h("circle", {"cx": "11.0", "cy": "2.0", "r": ".6"}),
                  h("circle", {"cx": "2.0", "cy": "4.4", "r": ".6"}),
                  h("circle", {"cx": "5.0", "cy": "4.4", "r": ".6"}),
                  h("circle", {"cx": "8.0", "cy": "4.4", "r": ".6"}),
                  h("circle", {"cx": "11.0", "cy": "4.4", "r": ".6"}),
                  h("circle", {"cx": "2.0", "cy": "6.8", "r": ".6"}),
                  h("circle", {"cx": "5.0", "cy": "6.8", "r": ".6"}),
                  h("circle", {"cx": "8.0", "cy": "6.8", "r": ".6"}),
                  h("circle", {"cx": "11.0", "cy": "6.8", "r": ".6"}),
                  h("circle", {"cx": "2.0", "cy": "9.2", "r": ".6"}),
                  h("circle", {"cx": "5.0", "cy": "9.2", "r": ".6"}),
                  h("circle", {"cx": "8.0", "cy": "9.2", "r": ".6"}),
                  h("circle", {"cx": "11.0", "cy": "9.2", "r": ".6"})))] : null,
            (v.isEN) ? [h("svg", {"width": "26", "height": "18", "viewBox": "0 0 30 20", "aria-hidden": "true", "style": "display:block;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.3)"},
                h("rect", {"width": "30", "height": "20", "fill": "#009C3B"}),
                h("path", {"d": "M15 2.4L27.6 10L15 17.6L2.4 10Z", "fill": "#FFDF00"}),
                h("circle", {"cx": "15", "cy": "10", "r": "4.7", "fill": "#002776"}),
                h("path", {"d": "M10.5 9.1q4.6-1.7 9 1.3", "fill": "none", "stroke": "#FFFFFF", "stroke-width": "1"}))] : null),
          h("button", {"type": "button", "class": "btn", "onClick": (v.toggleTheme), "aria-label": (v.themeLabel), "title": (v.themeLabel), "style": "width:44px;padding:0;justify-content:center"},
            (v.isCute) ? [h("svg", {"width": "20", "height": "20", "viewBox": "0 0 24 24", "aria-hidden": "true"},
                h("path", {"d": "M20 14.5A8.5 8.5 0 0 1 9.5 4a7.6 7.6 0 1 0 10.5 10.5z", "fill": "#F7C948", "stroke": "#7A5A00", "stroke-width": "1.4", "stroke-linejoin": "round"}))] : null,
            (v.isDark) ? [h("svg", {"width": "20", "height": "20", "viewBox": "0 0 24 24", "aria-hidden": "true"},
                h("path", {"d": "M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8", "stroke": "#FFB020", "stroke-width": "2.2", "stroke-linecap": "round"}),
                h("circle", {"cx": "12", "cy": "12", "r": "4.6", "fill": "#FFD23F", "stroke": "#E08A00", "stroke-width": "1.2"}))] : null)))),
    h("section", {"id": "topo", "style": "position:relative;overflow:hidden"},
      h("div", {"aria-hidden": "true", "style": "position:absolute;inset:0;pointer-events:none"},
        (v.cols || []).map(function (c) { return [h("div", {"class": "mx pix", "style": ""+"position:absolute;top:0;left:"+(c.left)+";opacity:"+(c.op)+";font-size:22px;line-height:23px;text-align:center;animation-duration:"+(c.dur)+";animation-delay:"+(c.delay)},
            h("div", {"style": ""+"transform:"+(c.flip)},
              h("span", {"class": "trail", "style": ""+"display:block;color:"+(c.color)},
                (c.trail)),
              h("span", {"style": ""+"display:block;color:"+(c.headColor)+";text-shadow:0 0 10px "+(c.color)},
                (c.head))))]; })),
      h("svg", {"aria-hidden": "true", "viewBox": "0 -16 900 202", "style": "position:absolute;top:0;right:0;width:min(900px,92%);height:auto;pointer-events:none"},
        h("defs", null,
          h("g", {"id": "sn-isis"},
            h("g", {"transform": "translate(-10 2.5)"},
              h("path", {"d": "M14 15L16 1L26 10Z", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2", "stroke-linejoin": "round"}),
              h("path", {"d": "M46 15L44 1L34 10Z", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2", "stroke-linejoin": "round"}),
              h("path", {"d": "M16.5 11L17.5 4.5L22.5 9Z", "fill": "#E9B7A6"}),
              h("path", {"d": "M43.5 11L42.5 4.5L37.5 9Z", "fill": "#E9B7A6"}),
              h("ellipse", {"cx": "30", "cy": "21", "rx": "16", "ry": "14", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2"}),
              h("path", {"d": "M24 9.5l2 4l2-3l2 3l2-3l2 3l2-4", "fill": "none", "stroke": "#5E4127", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round"}),
              h("path", {"d": "M14.5 20h4M14.8 24h3.6M45.5 20h-4M45.2 24h-3.6", "stroke": "#5E4127", "stroke-width": "1.6", "stroke-linecap": "round"}),
              h("ellipse", {"cx": "30", "cy": "24", "rx": "7", "ry": "6", "fill": "#F2E6D6"}),
              h("circle", {"cx": "23", "cy": "20", "r": "2.9", "fill": "#C9C43A"}),
              h("circle", {"cx": "37", "cy": "20", "r": "2.9", "fill": "#C9C43A"}),
              h("rect", {"x": "22.5", "y": "17.6", "width": "1.1", "height": "4.2", "rx": "0.55", "fill": "#1B1408"}),
              h("rect", {"x": "36.5", "y": "17.6", "width": "1.1", "height": "4.2", "rx": "0.55", "fill": "#1B1408"}),
              h("path", {"d": "M28.6 24.4h2.8l-1.4 1.8z", "fill": "#FF8FB0"}),
              h("path", {"d": "M30 26.2q-1.6 1.8-3.2 0.6M30 26.2q1.6 1.8 3.2 0.6", "fill": "none", "stroke": "#3E2A1A", "stroke-width": "1", "stroke-linecap": "round"}))),
          h("g", {"id": "sn-bug", "shape-rendering": "crispEdges"},
            h("g", {"style": "fill:var(--acc2)"},
              h("rect", {"x": "5", "y": "1", "width": "1", "height": "1"}),
              h("rect", {"x": "10", "y": "1", "width": "1", "height": "1"}),
              h("rect", {"x": "6", "y": "2", "width": "4", "height": "3"}),
              h("rect", {"x": "5", "y": "5", "width": "6", "height": "8"}),
              h("rect", {"x": "2", "y": "6", "width": "3", "height": "1"}),
              h("rect", {"x": "11", "y": "6", "width": "3", "height": "1"}),
              h("rect", {"x": "2", "y": "9", "width": "3", "height": "1"}),
              h("rect", {"x": "11", "y": "9", "width": "3", "height": "1"}),
              h("rect", {"x": "3", "y": "12", "width": "2", "height": "1"}),
              h("rect", {"x": "11", "y": "12", "width": "2", "height": "1"})),
            h("rect", {"x": "6", "y": "3", "width": "1", "height": "1", "style": "fill:var(--panel)"}),
            h("rect", {"x": "9", "y": "3", "width": "1", "height": "1", "style": "fill:var(--panel)"})),
          h("g", {"id": "sk-fl", "style": "fill:var(--petal);stroke:var(--acc2);stroke-width:.6"},
            h("path", {"d": "M0 0C-6-4-6-12-2-14L0-11.5L2-14C6-12 6-4 0 0Z"}),
            h("path", {"transform": "rotate(72)", "d": "M0 0C-6-4-6-12-2-14L0-11.5L2-14C6-12 6-4 0 0Z"}),
            h("path", {"transform": "rotate(144)", "d": "M0 0C-6-4-6-12-2-14L0-11.5L2-14C6-12 6-4 0 0Z"}),
            h("path", {"transform": "rotate(216)", "d": "M0 0C-6-4-6-12-2-14L0-11.5L2-14C6-12 6-4 0 0Z"}),
            h("path", {"transform": "rotate(288)", "d": "M0 0C-6-4-6-12-2-14L0-11.5L2-14C6-12 6-4 0 0Z"}),
            h("circle", {"r": "2.4", "style": "fill:var(--acc2);stroke:none"})),
          h("g", {"id": "isa-bot"},
            h("path", {"d": "M7 12L8.5 3L14.5 9Z", "fill": "#FFD6E2", "stroke": "#3A2A2F", "stroke-width": "1.4", "stroke-linejoin": "round"}),
            h("path", {"d": "M25 12L23.5 3L17.5 9Z", "fill": "#FFD6E2", "stroke": "#3A2A2F", "stroke-width": "1.4", "stroke-linejoin": "round"}),
            h("path", {"d": "M9.2 9.5L9.8 5.6L12.4 8.2Z", "fill": "#FF8FB0"}),
            h("path", {"d": "M22.8 9.5L22.2 5.6L19.6 8.2Z", "fill": "#FF8FB0"}),
            h("rect", {"x": "4", "y": "8", "width": "24", "height": "21", "rx": "8", "fill": "#FFD6E2", "stroke": "#3A2A2F", "stroke-width": "1.4"}),
            h("rect", {"x": "8", "y": "12.5", "width": "16", "height": "10.5", "rx": "4", "fill": "#2A1E22"}),
            h("path", {"d": "M11 19q2-3 4 0M17 19q2-3 4 0", "fill": "none", "stroke": "#FFB3C7", "stroke-width": "1.6", "stroke-linecap": "round"}),
            h("circle", {"cx": "8.5", "cy": "25.5", "r": "1.6", "fill": "#FF8FB0"}),
            h("circle", {"cx": "23.5", "cy": "25.5", "r": "1.6", "fill": "#FF8FB0"}),
            h("path", {"d": "M14.5 26q1.5 1.4 3 0", "fill": "none", "stroke": "#3A2A2F", "stroke-width": "1.1", "stroke-linecap": "round"}),
            h("use", {"href": "#sk-fl", "transform": "translate(24.5 5) scale(.3)"}))),
        h("g", {"style": "fill:none;stroke:var(--branch);stroke-linecap:round"},
          h("path", {"d": "M900 18C800 26 740 60 640 62C540 64 480 40 380 52C300 62 240 92 150 84C110 80 80 72 50 76", "style": "stroke-width:6"}),
          h("path", {"d": "M640 62C630 95 650 120 620 150M380 52C392 85 372 110 395 140M520 50C510 28 525 12 505 2M250 86C240 110 255 130 235 155M760 36C770 70 750 90 775 120M300 70C315 90 335 95 345 105", "style": "stroke-width:3"})),
        h("use", {"href": "#sk-fl", "transform": "translate(620 150) scale(1.4)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(395 140) scale(1.3)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(505 6) scale(1.1)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(235 155) scale(1.2)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(775 120) scale(1.4)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(700 48) scale(1.2)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(450 46) scale(1)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(150 84) scale(1.3)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(58 76) scale(1)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(840 24) scale(1.1)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(345 105) scale(.9)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(660 105) scale(.9)"}),
        h("g", {"style": "fill:var(--acc)"},
          h("circle", {"cx": "575", "cy": "62", "r": "3"}),
          h("circle", {"cx": "300", "cy": "70", "r": "3"}),
          h("circle", {"cx": "420", "cy": "49", "r": "2.6"}),
          h("circle", {"cx": "200", "cy": "90", "r": "2.6"}),
          h("circle", {"cx": "740", "cy": "45", "r": "3"}))),
      h("div", {"style": "position:relative;max-width:1200px;margin:0 auto;padding:150px 24px 96px;box-sizing:border-box;display:flex;flex-wrap:wrap;gap:48px;align-items:center"},
        h("div", {"style": "flex:1 1 520px;min-width:0"},
          h("h1", {"class": "holo", "style": "margin:0;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(64px,10vw,132px);line-height:1;letter-spacing:-2px"},
            "Isadora"),
          h("p", {"class": "pix", "style": "margin:12px 0 0;font-size:30px;color:var(--acc)"},
            (v.T.t5)),
          h("p", {"style": "margin:20px 0 0;max-width:540px;font-size:18px;line-height:1.6;color:var(--sub)"},
            (v.T.t6)),
          h("div", {"style": "display:flex;flex-wrap:wrap;gap:12px;margin-top:28px"},
            h("a", {"href": "#jogo", "class": "btn", "style": "background:var(--acc);color:var(--onacc)"},
              (v.T.t7)),
            h("a", {"href": "#projetos", "class": "btn"},
              (v.T.t8)))),
        h("div", {"style": "flex:0 1 380px;min-width:0;position:relative"},
          h("div", {"class": "win"},
            h("div", {"class": "bar"},
              h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--acc)"}),
              h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--ink)"}),
              h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--sub)"}),
              h("span", {"style": "margin-left:6px"},
                (v.T.t10))),
            h("div", {"style": "padding:16px;display:flex;flex-direction:column;gap:14px"},
              h("img", {"src": "img/isadora.jpg", "alt": (v.T.t11), "style": "display:block;width:100%;aspect-ratio:4 / 5;object-fit:cover;object-position:50% 30%;border-radius:12px"}),
              h("dl", {"style": "margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:baseline;font-size:15px"},
                h("dt", {"class": "pix", "style": "color:var(--sub);font-size:20px"},
                  (v.T.t12)),
                h("dd", {"style": "margin:0"},
                  (v.T.t13)),
                h("dt", {"class": "pix", "style": "color:var(--sub);font-size:20px"},
                  (v.T.t14)),
                h("dd", {"style": "margin:0"},
                  "Mercado Eletrônico"),
                h("dt", {"class": "pix", "style": "color:var(--sub);font-size:20px"},
                  (v.T.t15)),
                h("dd", {"style": "margin:0"},
                  (v.T.t16)),
                h("dt", {"class": "pix", "style": "color:var(--sub);font-size:20px"},
                  "base"),
                h("dd", {"style": "margin:0"},
                  (v.T.t17),
                  h("br", null),
                  (v.T.t18))))),
          h("div", {"class": "pix", "style": "position:absolute;top:-18px;right:-12px;transform:rotate(8deg);padding:4px 14px;border-radius:12px;background:linear-gradient(120deg,#FFD6E2,#FFFFFF,#FFC1D3);color:#1C1517;font-size:24px;border:2px solid #1C1517"},
            "LVL UP: AI DEV")))),
    h("section", {"id": "jogo", "ref": (v.setGame), "style": "position:relative;z-index:6;max-width:1200px;margin:0 auto;padding:56px 24px 72px"},
      h("p", {"class": "pix", "style": "margin:0;font-size:22px;color:var(--acc)"},
        h("svg", {"aria-hidden": "true", "width": "18", "height": "18", "viewBox": "-15 -15 30 30", "style": "vertical-align:-3px;margin-right:6px"},
          h("use", {"href": "#sk-fl"})),
        "// 01 · snake.exe"),
      h("h2", {"style": "margin:4px 0 8px;font-family:'Space Grotesk',sans-serif;font-size:44px;line-height:1.1"},
        "Snake Game"),
      h("p", {"style": "margin:0 0 28px;max-width:720px;font-size:17px;line-height:1.6;color:var(--sub)"},
        (v.T.t19)),
      h("div", {"style": "display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start"},
        h("div", {"class": "win", "style": "flex:1 1 640px;min-width:0"},
          h("div", {"class": "bar"},
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--acc)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--ink)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--sub)"}),
            h("span", {"style": "margin-left:6px"},
              "snake.exe")),
          h("div", {"style": "padding:16px"},
            h("div", {"class": "board", "tabindex": "0", "role": "application", "aria-label": (v.T.t20), "ref": (v.setBoard), "style": ""+"position:relative;width:100%;aspect-ratio:22 / 14;background-color:var(--panel);background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:"+(v.cw)+" "+(v.ch)+";border:2px solid var(--line);border-radius:12px;overflow:hidden;box-sizing:border-box"},
              h("div", {"style": ""+"position:absolute;left:"+(v.fl)+";top:"+(v.ft)+";width:"+(v.cw)+";height:"+(v.ch)+";display:flex;align-items:center;justify-content:center"},
                h("svg", {"viewBox": "0 0 16 16", "style": "width:78%;height:78%", "aria-hidden": "true"},
                  h("use", {"href": "#sn-bug"}))),
              (v.segs || []).map(function (g) { return [h("div", {"style": ""+"position:absolute;left:"+(g.l)+";top:"+(g.t)+";width:"+(v.cw)+";height:"+(v.ch)+";display:flex;align-items:center;justify-content:center;z-index:"+(g.z)},
                  (g.head) ? [h("svg", {"viewBox": "0 0 40 40", "style": "width:125%;height:125%;overflow:visible", "aria-hidden": "true"},
                      h("use", {"href": "#sn-isis"}))] : null,
                  (g.flower) ? [h("svg", {"viewBox": "-16 -16 32 32", "style": "width:92%;height:92%", "aria-hidden": "true"},
                      h("use", {"href": "#sk-fl"}))] : null,
                  (g.dot) ? [h("span", {"style": "width:64%;height:64%;border-radius:40%;background:var(--petal);border:2px solid var(--acc2);box-sizing:border-box"})] : null)]; }),
              (v.showOverlay) ? [h("div", {"style": "position:absolute;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:var(--veil);text-align:center;padding:16px"},
                  h("svg", {"viewBox": "0 0 40 40", "width": "84", "height": "84", "aria-hidden": "true"},
                    h("use", {"href": "#sn-isis"})),
                  h("p", {"style": "margin:0;font-family:'Space Grotesk',sans-serif;font-size:26px;font-weight:700;color:var(--ink)"},
                    (v.overlayTitle)),
                  h("button", {"type": "button", "class": "btn", "onClick": (v.start), "style": "background:var(--acc);color:var(--onacc);border-color:var(--acc)"},
                    (v.playLabel)))] : null))),
        h("div", {"style": "flex:1 1 320px;min-width:0;display:flex;flex-direction:column;gap:16px"},
          h("div", {"style": "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px"},
            h("div", {"class": "win", "style": "padding:14px 16px"},
              h("div", {"class": "pix", "style": "font-size:20px;color:var(--sub)"},
                "bugs"),
              h("div", {"style": "font-family:'Space Grotesk',sans-serif;font-size:40px;font-weight:700;color:var(--acc2)"},
                (v.score))),
            h("div", {"class": "win", "style": "padding:14px 16px"},
              h("div", {"class": "pix", "style": "font-size:20px;color:var(--sub)"},
                (v.T.t21)),
              h("div", {"style": "font-family:'Space Grotesk',sans-serif;font-size:40px;font-weight:700;color:var(--ink)"},
                (v.size))),
            h("div", {"class": "win", "style": "padding:14px 16px"},
              h("div", {"class": "pix", "style": "font-size:20px;color:var(--sub)"},
                (v.T.t22)),
              h("div", {"style": "font-family:'Space Grotesk',sans-serif;font-size:40px;font-weight:700;color:var(--ink)"},
                (v.best)))),
          h("p", {"aria-live": "polite", "aria-atomic": "true", "style": "margin:0;font-size:15px;line-height:1.5;color:var(--sub)"},
            (v.status)),
          h("div", {"style": "display:grid;grid-template-columns:repeat(3,48px);grid-template-rows:repeat(2,48px);gap:6px;justify-content:center"},
            h("span", null),
            h("button", {"type": "button", "class": "btn", "onClick": (v.up), "aria-label": (v.T.t23), "style": "padding:0;min-height:48px;justify-content:center"},
              h("svg", {"width": "22", "height": "22", "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", "style": "transform:rotate(0deg)"},
                h("path", {"d": "M12 19V5M5 12l7-7l7 7"}))),
            h("span", null),
            h("button", {"type": "button", "class": "btn", "onClick": (v.left), "aria-label": (v.T.t24), "style": "padding:0;min-height:48px;justify-content:center"},
              h("svg", {"width": "22", "height": "22", "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", "style": "transform:rotate(-90deg)"},
                h("path", {"d": "M12 19V5M5 12l7-7l7 7"}))),
            h("button", {"type": "button", "class": "btn", "onClick": (v.down), "aria-label": (v.T.t25), "style": "padding:0;min-height:48px;justify-content:center"},
              h("svg", {"width": "22", "height": "22", "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", "style": "transform:rotate(180deg)"},
                h("path", {"d": "M12 19V5M5 12l7-7l7 7"}))),
            h("button", {"type": "button", "class": "btn", "onClick": (v.right), "aria-label": (v.T.t26), "style": "padding:0;min-height:48px;justify-content:center"},
              h("svg", {"width": "22", "height": "22", "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "stroke-width": "2.6", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", "style": "transform:rotate(90deg)"},
                h("path", {"d": "M12 19V5M5 12l7-7l7 7"})))),
          h("div", {"class": "win"},
            h("div", {"class": "bar"},
              ""+(v.T.t27)+" "+(v.unlocked)+"/"+(v.total),
              h("button", {"type": "button", "onClick": (v.toggleAll), "style": "margin-left:auto;min-height:40px;padding:0 6px;background:none;border:0;cursor:pointer;font-family:'VT323',monospace;font-size:19px;color:var(--acc);text-decoration:underline"},
                (v.allLabel))),
            h("div", {"style": "display:flex;flex-wrap:wrap;gap:8px;padding:14px"},
              (v.skills || []).map(function (s) { return [(s.on) ? [h("span", {"class": "chip", "style": "border:2px solid var(--acc)"},
                    h("svg", {"width": "14", "height": "14", "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "stroke-width": "3", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true"},
                      h("path", {"d": "M5 12l5 5L20 7"})),
                    (s.n))] : null, (s.off) ? [h("span", {"class": "chip", "style": "border:2px dashed var(--line);color:var(--sub)"},
                    h("svg", {"width": "14", "height": "14", "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true"},
                      h("rect", {"x": "5", "y": "11", "width": "14", "height": "10", "rx": "2"}),
                      h("path", {"d": "M8 11V7a4 4 0 0 1 8 0v4"})),
                    "???")] : null]; })))))),
    h("section", {"id": "projetos", "style": "max-width:1200px;margin:0 auto;padding:24px 24px 72px"},
      h("p", {"class": "pix", "style": "margin:0;font-size:22px;color:var(--acc)"},
        h("svg", {"aria-hidden": "true", "width": "18", "height": "18", "viewBox": "-15 -15 30 30", "style": "vertical-align:-3px;margin-right:6px"},
          h("use", {"href": "#sk-fl"})),
        (v.T.t28)),
      h("h2", {"style": "margin:4px 0 28px;font-family:'Space Grotesk',sans-serif;font-size:44px;line-height:1.1"},
        (v.T.t29)),
      h("div", {"style": "display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px"},
        h("article", {"class": "win", "style": "display:flex;flex-direction:column"},
          h("div", {"class": "bar"},
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--acc)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--ink)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--sub)"}),
            h("span", {"style": "margin-left:6px"},
              "procurerisk.exe")),
          h("div", {"style": "aspect-ratio:16 / 9;overflow:hidden;border-bottom:2px solid var(--line);background:var(--chip)"},
            h("img", {"src": "img/proj-procurerisk.jpg", "alt": (v.T.t30), "style": "display:block;width:100%;height:100%;object-fit:cover;object-position:top"})),
          h("div", {"style": "padding:18px;display:flex;flex-direction:column;gap:10px;flex:1"},
            h("span", {"class": "pix", "style": "align-self:flex-start;padding:2px 10px;border-radius:8px;background:var(--acc2);color:var(--onacc2);font-size:20px"},
              (v.T.t31)),
            h("h3", {"style": "margin:0;font-family:'Space Grotesk',sans-serif;font-size:22px;line-height:1.2"},
              "ProcureRisk | Cotação Certa"),
            h("p", {"style": "margin:0;font-size:13px;color:var(--sub)"},
              (v.T.t32)),
            h("p", {"style": "margin:0;font-size:15px;line-height:1.55"},
              (v.T.t33)),
            h("div", {"class": "stk", "style": "display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:6px"},
              h("span", {"class": "pix", "style": "width:100%;font-size:18px;color:var(--sub)"},
                "stack"),
              h("span", {"class": "chip"},
                (v.T.t34)),
              h("span", {"class": "chip"},
                "Python"),
              h("span", {"class": "chip"},
                "JavaScript"),
              h("span", {"class": "chip"},
                "HTML"),
              h("span", {"class": "chip"},
                "CSS"),
              h("span", {"class": "chip"},
                "PostgreSQL"),
              h("span", {"class": "chip"},
                "Supabase"),
              h("span", {"class": "chip"},
                "pgAdmin"),
              h("span", {"class": "chip"},
                "Ollama"),
              h("span", {"class": "chip"},
                "Qwen"),
              h("span", {"class": "chip"},
                "RAG (BM25 + embeddings)"),
              h("span", {"class": "chip"},
                "Gmail API"),
              h("span", {"class": "chip"},
                "BrasilAPI"),
              h("span", {"class": "chip"},
                (v.T.t35)),
              h("span", {"class": "chip"},
                "pytest"),
              h("span", {"class": "chip"},
                "Playwright"),
              h("span", {"class": "chip"},
                "GitHub Actions"),
              h("span", {"class": "chip"},
                "Vercel"),
              h("span", {"class": "chip"},
                "Spec Kit"),
              h("span", {"class": "chip"},
                "Claude Code"),
              h("span", {"class": "chip"},
                "Claude Design")),
            h("div", {"style": "display:flex;flex-wrap:wrap;gap:16px;font-size:15px"},
              h("a", {"href": "https://procurerisk.vercel.app/"},
                (v.T.t36)),
              h("a", {"href": "https://github.com/vaz-123ale/ProcureRisk"},
                "GitHub →")))),
        h("article", {"class": "win", "style": "display:flex;flex-direction:column"},
          h("div", {"class": "bar"},
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--acc)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--ink)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--sub)"}),
            h("span", {"style": "margin-left:6px"},
              "flowstock.exe")),
          h("div", {"style": "aspect-ratio:16 / 9;overflow:hidden;border-bottom:2px solid var(--line);background:var(--chip)"},
            h("img", {"src": "img/proj-flowstock.jpg", "alt": (v.T.t37), "style": "display:block;width:100%;height:100%;object-fit:cover;object-position:top left"})),
          h("div", {"style": "padding:18px;display:flex;flex-direction:column;gap:10px;flex:1"},
            h("span", {"class": "pix", "style": "align-self:flex-start;padding:2px 10px;border-radius:8px;background:var(--acc2);color:var(--onacc2);font-size:20px"},
              (v.T.t38)),
            h("h3", {"style": "margin:0;font-family:'Space Grotesk',sans-serif;font-size:22px;line-height:1.2"},
              "FlowStock"),
            h("p", {"style": "margin:0;font-size:13px;color:var(--sub)"},
              (v.T.t39)),
            h("p", {"style": "margin:0;font-size:15px;line-height:1.55"},
              (v.T.t40)),
            h("div", {"class": "stk", "style": "display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:6px"},
              h("span", {"class": "pix", "style": "width:100%;font-size:18px;color:var(--sub)"},
                "stack"),
              h("span", {"class": "chip"},
                (v.T.t41)),
              h("span", {"class": "chip"},
                "JavaScript"),
              h("span", {"class": "chip"},
                "Node.js"),
              h("span", {"class": "chip"},
                "Express"),
              h("span", {"class": "chip"},
                "PostgreSQL"),
              h("span", {"class": "chip"},
                "HTML"),
              h("span", {"class": "chip"},
                "CSS")),
            h("div", {"style": "display:flex;flex-wrap:wrap;gap:16px;font-size:15px"},
              h("a", {"href": "https://flowstock-mfhp.onrender.com"},
                (v.T.t36)),
              h("a", {"href": "https://github.com/isadora-cmn/flowstock-logistica-api"},
                "GitHub →")))),
        h("article", {"class": "win", "style": "display:flex;flex-direction:column"},
          h("div", {"class": "bar"},
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--acc)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--ink)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--sub)"}),
            h("span", {"style": "margin-left:6px"},
              "aws.exe")),
          h("div", {"style": "aspect-ratio:16 / 9;overflow:hidden;border-bottom:2px solid var(--line);background:var(--chip)"},
            h("img", {"src": "img/proj-aws.jpg", "alt": (v.T.t42), "style": "display:block;width:100%;height:100%;object-fit:contain;background:#FFFFFF"})),
          h("div", {"style": "padding:18px;display:flex;flex-direction:column;gap:10px;flex:1"},
            h("span", {"class": "pix", "style": "align-self:flex-start;padding:2px 10px;border-radius:8px;background:var(--acc2);color:var(--onacc2);font-size:20px"},
              (v.T.t43)),
            h("h3", {"style": "margin:0;font-family:'Space Grotesk',sans-serif;font-size:22px;line-height:1.2"},
              "AWS Code Girls 2025"),
            h("p", {"style": "margin:0;font-size:13px;color:var(--sub)"},
              "Bootcamp Santander Code Girls 2025"),
            h("p", {"style": "margin:0;font-size:15px;line-height:1.55"},
              (v.T.t44)),
            h("div", {"class": "stk", "style": "display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:6px"},
              h("span", {"class": "pix", "style": "width:100%;font-size:18px;color:var(--sub)"},
                "stack"),
              h("span", {"class": "chip"},
                "AWS"),
              h("span", {"class": "chip"},
                "EC2"),
              h("span", {"class": "chip"},
                "Lambda"),
              h("span", {"class": "chip"},
                "S3"),
              h("span", {"class": "chip"},
                "CloudFormation"),
              h("span", {"class": "chip"},
                "Step Functions")),
            h("div", {"style": "display:flex;flex-wrap:wrap;gap:16px;font-size:15px"},
              h("a", {"href": "https://github.com/isadora-cmn/AWS-CodeGirls-2025"},
                (v.T.t45))))),
        h("a", {"class": "win", "href": "https://github.com/isadora-cmn", "style": "grid-column:1 / -1;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 16px;padding:20px 24px;text-decoration:none;color:var(--ink);border-style:dashed;text-align:center"},
          h("svg", {"aria-hidden": "true", "width": "40", "height": "40", "viewBox": "-15 -15 30 30"},
            h("use", {"href": "#sk-fl"})),
          h("span", {"style": "font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:700"},
            (v.T.t46)),
          h("span", {"class": "pix", "style": "font-size:22px;color:var(--acc)"},
            "github.com/isadora-cmn →")))),
    h("section", {"id": "certificados", "style": "max-width:1200px;margin:0 auto;padding:24px 24px 72px"},
      h("p", {"class": "pix", "style": "margin:0;font-size:22px;color:var(--acc)"},
        h("svg", {"aria-hidden": "true", "width": "18", "height": "18", "viewBox": "-15 -15 30 30", "style": "vertical-align:-3px;margin-right:6px"},
          h("use", {"href": "#sk-fl"})),
        (v.T.t47)),
      h("h2", {"style": "margin:4px 0 28px;font-family:'Space Grotesk',sans-serif;font-size:44px;line-height:1.1"},
        (v.T.t48)),
      h("div", {"style": "display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px"},
        (v.certs || []).map(function (x) { return [h("article", {"class": "win", "style": "display:flex;flex-direction:column"},
            h("div", {"class": "bar"},
              h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--acc)"}),
              h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--ink)"}),
              h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--sub)"}),
              h("span", {"style": "margin-left:6px"},
                (x.file))),
            h("div", {"style": "padding:18px;display:flex;flex-direction:column;gap:8px;flex:1"},
              h("span", {"class": "pix", "style": "align-self:flex-start;padding:2px 10px;border-radius:8px;background:var(--acc2);color:var(--onacc2);font-size:20px"},
                (x.date)),
              h("h3", {"style": "margin:0;font-family:'Space Grotesk',sans-serif;font-size:21px;line-height:1.25"},
                (x.title)),
              h("p", {"style": "margin:0;font-size:13px;color:var(--sub)"},
                (x.issuer)),
              h("p", {"style": "margin:0;font-size:15px;line-height:1.55"},
                (x.desc)),
              h("p", {"class": "pix", "style": "margin:auto 0 0;padding-top:6px;font-size:19px;color:var(--acc)"},
                (x.tags)),
              h("a", {"href": (x.url), "style": "font-size:15px"},
                (x.link))))]; }))),
    h("section", {"id": "historia", "style": "max-width:1200px;margin:0 auto;padding:24px 24px 72px"},
      h("p", {"class": "pix", "style": "margin:0;font-size:22px;color:var(--acc)"},
        h("svg", {"aria-hidden": "true", "width": "18", "height": "18", "viewBox": "-15 -15 30 30", "style": "vertical-align:-3px;margin-right:6px"},
          h("use", {"href": "#sk-fl"})),
        (v.T.t49)),
      h("h2", {"style": "margin:4px 0 28px;font-family:'Space Grotesk',sans-serif;font-size:44px;line-height:1.1"},
        (v.T.t50)),
      h("div", {"style": "display:flex;flex-wrap:wrap;gap:32px;align-items:flex-start"},
        h("div", {"class": "win", "style": "flex:2 1 520px;min-width:0"},
          h("div", {"class": "bar"},
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--acc)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--ink)"}),
            h("span", {"style": "width:10px;height:10px;border-radius:50%;background:var(--sub)"}),
            h("span", {"style": "margin-left:6px"},
              (v.T.t51))),
          h("ol", {"style": "list-style:none;margin:0;padding:22px;display:flex;flex-direction:column;gap:20px"},
            h("li", {"style": "display:flex;flex-wrap:wrap;gap:6px 18px"},
              h("span", {"class": "pix", "style": "min-width:236px;font-size:22px;color:var(--acc)"},
                "[2023-2024]"),
              h("div", {"style": "flex:1 1 300px"},
                h("strong", {"style": "font-size:17px"},
                  (v.T.t52)),
                h("p", {"style": "margin:4px 0 0;font-size:15px;line-height:1.5;color:var(--sub)"},
                  (v.T.t53)))),
            h("li", {"style": "display:flex;flex-wrap:wrap;gap:6px 18px"},
              h("span", {"class": "pix", "style": "min-width:236px;font-size:22px;color:var(--acc)"},
                "[2025]"),
              h("div", {"style": "flex:1 1 300px"},
                h("strong", {"style": "font-size:17px"},
                  (v.T.t54)),
                h("p", {"style": "margin:4px 0 0;font-size:15px;line-height:1.5;color:var(--sub)"},
                  (v.T.t55)))),
            h("li", {"style": "display:flex;flex-wrap:wrap;gap:6px 18px"},
              h("span", {"class": "pix", "style": "min-width:236px;font-size:22px;color:var(--acc)"},
                (v.T.t56)),
              h("div", {"style": "flex:1 1 300px"},
                h("strong", {"style": "font-size:17px"},
                  (v.T.t57)),
                h("p", {"style": "margin:4px 0 0;font-size:15px;line-height:1.5;color:var(--sub)"},
                  (v.T.t58)))),
            h("li", {"style": "display:flex;flex-wrap:wrap;gap:6px 18px"},
              h("span", {"class": "pix", "style": "min-width:236px;font-size:22px;color:var(--acc)"},
                "[nov 2026]"),
              h("div", {"style": "flex:1 1 300px"},
                h("strong", {"style": "font-size:17px"},
                  (v.T.t59)),
                h("p", {"style": "margin:4px 0 0;font-size:15px;line-height:1.5;color:var(--sub)"},
                  (v.T.t60)))),
            h("li", {"style": "display:flex;flex-wrap:wrap;gap:6px 18px"},
              h("span", {"class": "pix", "style": "min-width:236px;font-size:22px;color:var(--acc)"},
                (v.T.t61)),
              h("div", {"style": "flex:1 1 300px"},
                h("strong", {"style": "font-size:17px"},
                  (v.T.t62)),
                h("p", {"style": "margin:4px 0 0;font-size:15px;line-height:1.5;color:var(--sub)"},
                  (v.T.t63)))),
            h("li", {"style": "display:flex;flex-wrap:wrap;gap:6px 18px"},
              h("span", {"class": "pix", "style": "min-width:236px;font-size:22px;color:var(--acc)"},
                "[2027]"),
              h("div", {"style": "flex:1 1 300px"},
                h("strong", {"style": "font-size:17px"},
                  (v.T.t64)),
                h("p", {"style": "margin:4px 0 0;font-size:15px;line-height:1.5;color:var(--sub)"},
                  (v.T.t65)))),
            h("li", {"class": "pix", "style": "font-size:22px;color:var(--sub)"},
              (v.T.t66),
              h("span", {"class": "blink", "style": "color:var(--acc)"},
                "_")))),
        h("div", {"style": "flex:1 1 300px;min-width:0;display:flex;flex-direction:column;align-items:center;gap:16px"},
          h("div", {"style": "display:flex;flex-wrap:wrap;gap:18px;justify-content:center;padding-top:8px"},
            h("figure", {"style": "margin:0;width:168px;box-sizing:border-box;background:#FFFFFF;padding:10px 10px 12px;border-radius:6px;transform:rotate(-3deg);box-shadow:0 6px 18px rgba(0,0,0,.25)"},
              h("img", {"src": "img/loki.jpg", "alt": (v.T.t67), "style": "display:block;width:100%;aspect-ratio:4 / 5;object-fit:cover;border-radius:3px"}),
              h("figcaption", {"class": "pix", "style": "margin-top:8px;font-size:22px;color:#1C1517;text-align:center"},
                "Loki")),
            h("figure", {"style": "margin:0;width:168px;box-sizing:border-box;background:#FFFFFF;padding:10px 10px 12px;border-radius:6px;transform:rotate(3deg);box-shadow:0 6px 18px rgba(0,0,0,.25)"},
              h("img", {"src": "img/isis.jpg", "alt": (v.T.t68), "style": "display:block;width:100%;aspect-ratio:4 / 5;object-fit:cover;border-radius:3px"}),
              h("figcaption", {"class": "pix", "style": "margin-top:8px;font-size:22px;color:#1C1517;text-align:center"},
                "Isis"))),
          h("p", {"class": "pix", "style": "margin:0;font-size:21px;color:var(--sub);text-align:center"},
            (v.T.t69))))),
    h("section", {"id": "bot", "style": "max-width:1200px;margin:0 auto;padding:24px 24px 72px"},
      h("p", {"class": "pix", "style": "margin:0;font-size:22px;color:var(--acc)"},
        h("svg", {"aria-hidden": "true", "width": "18", "height": "18", "viewBox": "-15 -15 30 30", "style": "vertical-align:-3px;margin-right:6px"},
          h("use", {"href": "#sk-fl"})),
        "// 05 · neko.ai"),
      h("h2", {"style": "margin:4px 0 28px;font-family:'Space Grotesk',sans-serif;font-size:44px;line-height:1.1"},
        (v.T.t70)),
      h("div", {"class": "win", "style": "max-width:780px"},
        h("div", {"class": "bar"},
          h("svg", {"aria-hidden": "true", "width": "30", "height": "30", "viewBox": "0 0 32 32"},
            h("use", {"href": "#isa-bot"})),
          h("span", {"style": "margin-left:4px"},
            "neko.ai"),
          h("span", {"style": "width:8px;height:8px;border-radius:50%;background:var(--acc);margin-left:6px"}),
          h("span", null,
            "online")),
        h("div", {"aria-live": "polite", "style": "padding:20px;display:flex;flex-direction:column;gap:12px;min-height:180px;box-sizing:border-box"},
          h("div", {"style": "display:flex;gap:10px;align-items:flex-end;max-width:85%"},
            h("svg", {"aria-hidden": "true", "width": "34", "height": "34", "viewBox": "0 0 32 32", "style": "flex:none"},
              h("use", {"href": "#isa-bot"})),
            h("div", {"style": "background:var(--chip);padding:12px 16px;border-radius:16px 16px 16px 4px;font-size:15px;line-height:1.5"},
              (v.T.t71))),
          (v.hasAnswer) ? [h("div", {"style": "display:flex;flex-direction:column;gap:12px"},
              h("div", {"style": "align-self:flex-end;max-width:80%;background:var(--acc2);color:var(--onacc2);padding:12px 16px;border-radius:16px 16px 4px 16px;font-size:15px;line-height:1.5"},
                (v.question)),
              h("div", {"style": "display:flex;gap:10px;align-items:flex-end;max-width:85%"},
                h("svg", {"aria-hidden": "true", "width": "34", "height": "34", "viewBox": "0 0 32 32", "style": "flex:none"},
                  h("use", {"href": "#isa-bot"})),
                h("div", {"style": "background:var(--chip);padding:12px 16px;border-radius:16px 16px 16px 4px;font-size:15px;line-height:1.5"},
                  (v.answer))))] : null),
        h("div", {"style": "display:flex;flex-wrap:wrap;gap:8px;padding:0 20px 20px"},
          (v.asks || []).map(function (a) { return [h("button", {"type": "button", "class": "btn", "onClick": (a.pick), "aria-pressed": (a.pressed), "style": "font-family:Inter,system-ui,sans-serif;font-size:14px"},
              (a.q))]; })))),
    h("section", {"id": "contato", "style": "max-width:1200px;margin:0 auto;padding:24px 24px 96px"},
      h("div", {"class": "win", "style": "padding:48px 32px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px"},
        h("p", {"class": "pix", "style": "margin:0;font-size:24px;color:var(--acc)"},
          (v.T.t72)),
        h("h2", {"class": "holo", "style": "margin:0;font-family:'Space Grotesk',sans-serif;font-size:clamp(40px,6vw,72px);line-height:1.05"},
          (v.T.t73)),
        h("p", {"style": "margin:0;font-size:17px;line-height:1.6;color:var(--sub);max-width:520px"},
          (v.T.t74)),
        h("div", {"style": "display:flex;flex-wrap:wrap;gap:12px;justify-content:center"},
          h("a", {"class": "btn", "href": "https://www.linkedin.com/in/isadora-cmn/", "style": "background:var(--acc);color:var(--onacc)"},
            "LinkedIn"),
          h("a", {"class": "btn", "href": "https://github.com/isadora-cmn"},
            "GitHub"),
          h("a", {"class": "btn", "href": "mailto:isadoramilitao2708@gmail.com"},
            "isadoramilitao2708@gmail.com")))),
    h("footer", {"style": "position:relative;border-top:2px dashed var(--line);padding:40px 24px 48px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px"},
      h("svg", {"aria-hidden": "true", "viewBox": "0 -18 420 104", "style": "width:min(420px,80%);height:auto"},
        h("g", {"style": "fill:none;stroke:var(--branch);stroke-linecap:round"},
          h("path", {"d": "M10 40C90 30 150 52 210 40C270 28 330 50 410 36", "style": "stroke-width:4"}),
          h("path", {"d": "M120 42C126 56 118 64 128 68M300 38C292 22 304 12 296 4", "style": "stroke-width:2.4"})),
        h("use", {"href": "#sk-fl", "transform": "translate(60 34) scale(1)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(128 64) scale(.9)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(210 40) scale(1.3)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(296 6) scale(.9)"}),
        h("use", {"href": "#sk-fl", "transform": "translate(360 42) scale(1.1)"})),
      h("div", {"style": "display:flex;flex-wrap:wrap;gap:18px;justify-content:center;font-size:15px"},
        h("a", {"href": "https://www.linkedin.com/in/isadora-cmn/"},
          "LinkedIn"),
        h("a", {"href": "https://github.com/isadora-cmn"},
          "GitHub"),
        h("a", {"href": "mailto:isadoramilitao2708@gmail.com"},
          "E-mail")),
      h("p", {"class": "pix", "style": "margin:0;font-size:20px;color:var(--sub)"},
        (v.T.t75))),
    h("div", {"aria-hidden": "true", "style": "position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:4"},
      (v.petals || []).map(function (p) { return [h("div", {"class": "petal", "style": ""+"position:absolute;left:"+(p.left)+";top:"+(p.top)+";animation-duration:"+(p.dur)+";animation-delay:"+(p.delay)},
          h("div", {"class": "sway", "style": ""+"animation-duration:"+(p.sway)+";animation-delay:"+(p.swayDelay)},
            h("svg", {"viewBox": "0 0 20 20", "style": ""+"display:block;width:"+(p.size)+"px;height:"+(p.size)+"px;transform:rotate("+(p.rot)+")"},
              h("path", {"d": "M10 20C1 13 2 4 8.4 1L10 3.2L11.6 1C18 4 19 13 10 20Z", "style": "fill:var(--petal)"}))))]; })),
    h("div", {"style": "position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:5"},
      h("div", {"class": "roam", "style": ""+"position:absolute;left:"+(v.w.left)+";top:"+(v.w.top)+";transition:left "+(v.w.dur)+" linear, top "+(v.w.dur)+" linear;pointer-events:auto"},
        h("button", {"type": "button", "class": (v.w.cls), "onClick": (v.w.click), "onPointerEnter": (v.w.enter), "onPointerLeave": (v.w.leave), "aria-label": (v.T.t76), "style": "position:relative;display:block;background:none;border:0;padding:0;cursor:pointer;border-radius:12px"},
          (v.w.talk) ? [h("span", {"class": "pix", "style": "position:absolute;bottom:100%;left:18px;background:var(--panel);border:2px solid var(--acc);border-radius:10px;padding:0 8px;font-size:20px;color:var(--ink);white-space:nowrap"},
              (v.w.text))] : null,
          (v.w.tag) ? [h("span", {"class": "pix", "style": "position:absolute;bottom:100%;left:8px;background:var(--acc);color:var(--onacc);border-radius:999px;padding:1px 14px;font-size:24px;white-space:nowrap"},
              (v.w.text))] : null,
          (v.w.nap) ? [h("span", {"class": "pix", "style": "position:absolute;bottom:92%;right:-8px;font-size:22px;color:var(--sub)"},
              "z z z")] : null,
          h("span", {"style": ""+"display:block;transform:"+(v.w.face)},
            (v.w.walk) ? [h("svg", {"width": "110", "height": "70", "viewBox": "0 0 72 46", "aria-hidden": "true", "style": "display:block"},
                h("path", {"d": "M12 22 C3 19 3 8 9 5", "fill": "none", "stroke": "#2A1838", "stroke-width": "6", "stroke-linecap": "round"}),
                h("path", {"d": "M12 22 C3 19 3 8 9 5", "fill": "none", "stroke": "#F6C9A4", "stroke-width": "3", "stroke-linecap": "round"}),
                h("rect", {"class": "leg a", "x": "15", "y": "28", "width": "5", "height": "12", "rx": "2.5", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "1.6"}),
                h("rect", {"class": "leg b", "x": "23", "y": "28", "width": "5", "height": "12", "rx": "2.5", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "1.6"}),
                h("rect", {"class": "leg b", "x": "36", "y": "28", "width": "5", "height": "12", "rx": "2.5", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "1.6"}),
                h("rect", {"class": "leg a", "x": "43", "y": "28", "width": "5", "height": "12", "rx": "2.5", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "1.6"}),
                h("rect", {"x": "10", "y": "15", "width": "40", "height": "19", "rx": "9.5", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "2"}),
                h("path", {"d": "M44 10 L45 0 L52 6 Z", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "2", "stroke-linejoin": "round"}),
                h("path", {"d": "M56 6 L62 0 L62 11 Z", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "2", "stroke-linejoin": "round"}),
                h("circle", {"cx": "54", "cy": "15", "r": "11", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "2"}),
                h("path", {"d": "M46.4 7.2 L46.8 3.2 L49.6 5.6 Z", "fill": "#F7B48C"}),
                h("ellipse", {"cx": "54", "cy": "18", "rx": "5", "ry": "4", "fill": "#F6C9A4"}),
                h("circle", {"cx": "50", "cy": "14.2", "r": "2", "fill": "#8EC5EE"}),
                h("circle", {"cx": "58", "cy": "14.2", "r": "2", "fill": "#8EC5EE"}),
                h("circle", {"cx": "50.3", "cy": "14.2", "r": "0.9", "fill": "#1B2A3A"}),
                h("circle", {"cx": "58.3", "cy": "14.2", "r": "0.9", "fill": "#1B2A3A"}),
                h("path", {"d": "M53 18 h2 l-1 1.4z", "fill": "#FF8FB0"}),
                h("path", {"d": "M44.5 19 q1.6 6 -0.6 11", "fill": "none", "stroke": "#5BB8F0", "stroke-width": "2.6", "stroke-linecap": "round"}))] : null,
            (v.w.still) ? [h("svg", {"width": "70", "height": "77", "viewBox": "0 0 60 66", "aria-hidden": "true", "style": "display:block"},
                h("path", {"d": "M44 59 C58 59 58 41 50 37", "fill": "none", "stroke": "#2A1838", "stroke-width": "6", "stroke-linecap": "round"}),
                h("path", {"d": "M44 59 C58 59 58 41 50 37", "fill": "none", "stroke": "#F6C9A4", "stroke-width": "3", "stroke-linecap": "round"}),
                h("ellipse", {"cx": "30", "cy": "48", "rx": "16", "ry": "16", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "2"}),
                h("path", {"d": "M24 64 v-6 M36 64 v-6", "stroke": "#2A1838", "stroke-width": "1.5", "stroke-linecap": "round"}),
                h("path", {"d": "M14 15 L16 1 L26 10 Z", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "2", "stroke-linejoin": "round"}),
                h("path", {"d": "M46 15 L44 1 L34 10 Z", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "2", "stroke-linejoin": "round"}),
                h("path", {"d": "M16.5 11 L17.5 4.5 L22.5 9 Z", "fill": "#F7B48C"}),
                h("path", {"d": "M43.5 11 L42.5 4.5 L37.5 9 Z", "fill": "#F7B48C"}),
                h("ellipse", {"cx": "30", "cy": "21", "rx": "16", "ry": "14", "fill": "#FFF8F0", "stroke": "#2A1838", "stroke-width": "2"}),
                h("ellipse", {"cx": "30", "cy": "23", "rx": "7", "ry": "6", "fill": "#F6C9A4"}),
                h("circle", {"cx": "23", "cy": "20", "r": "2.9", "fill": "#8EC5EE"}),
                h("circle", {"cx": "37", "cy": "20", "r": "2.9", "fill": "#8EC5EE"}),
                h("circle", {"cx": "23.3", "cy": "20", "r": "1.2", "fill": "#1B2A3A"}),
                h("circle", {"cx": "37.3", "cy": "20", "r": "1.2", "fill": "#1B2A3A"}),
                h("path", {"d": "M28.6 24.4 h2.8 l-1.4 1.8z", "fill": "#FF8FB0"}),
                h("path", {"d": "M30 26.2 q-1.6 1.8 -3.2 0.6 M30 26.2 q1.6 1.8 3.2 0.6", "fill": "none", "stroke": "#2A1838", "stroke-width": "1", "stroke-linecap": "round"}),
                h("path", {"d": "M19 34 Q30 38 41 34", "fill": "none", "stroke": "#5BB8F0", "stroke-width": "3", "stroke-linecap": "round"}),
                h("circle", {"cx": "30", "cy": "38.6", "r": "2.6", "fill": "#D9DEE5", "stroke": "#2A1838", "stroke-width": "1"}))] : null))),
      h("div", {"class": "roam", "style": ""+"position:absolute;left:"+(v.t.left)+";top:"+(v.t.top)+";transition:left "+(v.t.dur)+" linear, top "+(v.t.dur)+" linear;pointer-events:auto"},
        h("button", {"type": "button", "class": (v.t.cls), "onClick": (v.t.click), "onPointerEnter": (v.t.enter), "onPointerLeave": (v.t.leave), "aria-label": (v.T.t77), "style": "position:relative;display:block;background:none;border:0;padding:0;cursor:pointer;border-radius:12px"},
          (v.t.talk) ? [h("span", {"class": "pix", "style": "position:absolute;bottom:100%;left:18px;background:var(--panel);border:2px solid var(--acc);border-radius:10px;padding:0 8px;font-size:20px;color:var(--ink);white-space:nowrap"},
              (v.t.text))] : null,
          (v.t.tag) ? [h("span", {"class": "pix", "style": "position:absolute;bottom:100%;left:8px;background:var(--acc);color:var(--onacc);border-radius:999px;padding:1px 14px;font-size:24px;white-space:nowrap"},
              (v.t.text))] : null,
          (v.t.nap) ? [h("span", {"class": "pix", "style": "position:absolute;bottom:92%;right:-8px;font-size:22px;color:var(--sub)"},
              "z z z")] : null,
          h("span", {"style": ""+"display:block;transform:"+(v.t.face)},
            (v.t.walk) ? [h("svg", {"width": "110", "height": "70", "viewBox": "0 0 72 46", "aria-hidden": "true", "style": "display:block"},
                h("path", {"d": "M12 22 C3 19 3 8 9 5", "fill": "none", "stroke": "#3E2A1A", "stroke-width": "6", "stroke-linecap": "round"}),
                h("path", {"d": "M12 22 C3 19 3 8 9 5", "fill": "none", "stroke": "#B8946A", "stroke-width": "3", "stroke-linecap": "round"}),
                h("rect", {"class": "leg a", "x": "15", "y": "28", "width": "5", "height": "12", "rx": "2.5", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "1.6"}),
                h("rect", {"class": "leg b", "x": "23", "y": "28", "width": "5", "height": "12", "rx": "2.5", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "1.6"}),
                h("rect", {"class": "leg b", "x": "36", "y": "28", "width": "5", "height": "12", "rx": "2.5", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "1.6"}),
                h("rect", {"class": "leg a", "x": "43", "y": "28", "width": "5", "height": "12", "rx": "2.5", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "1.6"}),
                h("rect", {"x": "10", "y": "15", "width": "40", "height": "19", "rx": "9.5", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2"}),
                h("path", {"d": "M22 16.5 v7 M28 16 v8 M34 16.5 v7 M40 17 v6", "stroke": "#5E4127", "stroke-width": "2.6", "stroke-linecap": "round"}),
                h("path", {"d": "M44 10 L45 0 L52 6 Z", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2", "stroke-linejoin": "round"}),
                h("path", {"d": "M56 6 L62 0 L62 11 Z", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2", "stroke-linejoin": "round"}),
                h("circle", {"cx": "54", "cy": "15", "r": "11", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2"}),
                h("path", {"d": "M51.5 5.5 v4 M54 5 v5 M56.5 5.5 v4", "stroke": "#5E4127", "stroke-width": "1.8", "stroke-linecap": "round"}),
                h("ellipse", {"cx": "54", "cy": "19.5", "rx": "5", "ry": "3.6", "fill": "#F2E6D6"}),
                h("circle", {"cx": "50", "cy": "14.2", "r": "2", "fill": "#C9C43A"}),
                h("circle", {"cx": "58", "cy": "14.2", "r": "2", "fill": "#C9C43A"}),
                h("rect", {"x": "49.6", "y": "12.6", "width": "0.9", "height": "3.2", "rx": "0.45", "fill": "#1B1408"}),
                h("rect", {"x": "57.6", "y": "12.6", "width": "0.9", "height": "3.2", "rx": "0.45", "fill": "#1B1408"}),
                h("path", {"d": "M53 18 h2 l-1 1.4z", "fill": "#E98A8A"}),
                h("path", {"d": "M44.5 19 q1.6 6 -0.6 11", "fill": "none", "stroke": "#FF8FC0", "stroke-width": "2.6", "stroke-linecap": "round"}))] : null,
            (v.t.still) ? [h("svg", {"width": "70", "height": "77", "viewBox": "0 0 60 66", "aria-hidden": "true", "style": "display:block"},
                h("path", {"d": "M44 59 C58 59 58 41 50 37", "fill": "none", "stroke": "#3E2A1A", "stroke-width": "6", "stroke-linecap": "round"}),
                h("path", {"d": "M44 59 C58 59 58 41 50 37", "fill": "none", "stroke": "#B8946A", "stroke-width": "3", "stroke-linecap": "round"}),
                h("ellipse", {"cx": "30", "cy": "48", "rx": "16", "ry": "16", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2"}),
                h("path", {"d": "M17 44 q6 2 8 -2 M43 44 q-6 2 -8 -2 M18 52 q5 2 7 -1 M42 52 q-5 2 -7 -1", "fill": "none", "stroke": "#5E4127", "stroke-width": "2", "stroke-linecap": "round"}),
                h("ellipse", {"cx": "30", "cy": "49", "rx": "7", "ry": "10", "fill": "#E8D6BE"}),
                h("path", {"d": "M24 64 v-6 M36 64 v-6", "stroke": "#3E2A1A", "stroke-width": "1.5", "stroke-linecap": "round"}),
                h("path", {"d": "M14 15 L16 1 L26 10 Z", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2", "stroke-linejoin": "round"}),
                h("path", {"d": "M46 15 L44 1 L34 10 Z", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2", "stroke-linejoin": "round"}),
                h("path", {"d": "M16.5 11 L17.5 4.5 L22.5 9 Z", "fill": "#E9B7A6"}),
                h("path", {"d": "M43.5 11 L42.5 4.5 L37.5 9 Z", "fill": "#E9B7A6"}),
                h("ellipse", {"cx": "30", "cy": "21", "rx": "16", "ry": "14", "fill": "#B8946A", "stroke": "#3E2A1A", "stroke-width": "2"}),
                h("path", {"d": "M24 9.5 l2 4 l2 -3 l2 3 l2 -3 l2 3 l2 -4", "fill": "none", "stroke": "#5E4127", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round"}),
                h("path", {"d": "M14.5 20 h4 M14.8 24 h3.6 M45.5 20 h-4 M45.2 24 h-3.6", "stroke": "#5E4127", "stroke-width": "1.6", "stroke-linecap": "round"}),
                h("ellipse", {"cx": "30", "cy": "26", "rx": "6.5", "ry": "5", "fill": "#F2E6D6"}),
                h("circle", {"cx": "23", "cy": "19.5", "r": "2.9", "fill": "#C9C43A"}),
                h("circle", {"cx": "37", "cy": "19.5", "r": "2.9", "fill": "#C9C43A"}),
                h("rect", {"x": "22.5", "y": "17.4", "width": "1.1", "height": "4.2", "rx": "0.55", "fill": "#1B1408"}),
                h("rect", {"x": "36.5", "y": "17.4", "width": "1.1", "height": "4.2", "rx": "0.55", "fill": "#1B1408"}),
                h("path", {"d": "M28.6 24.4 h2.8 l-1.4 1.8z", "fill": "#E98A8A"}),
                h("path", {"d": "M30 26.2 q-1.6 1.8 -3.2 0.6 M30 26.2 q1.6 1.8 3.2 0.6", "fill": "none", "stroke": "#3E2A1A", "stroke-width": "1", "stroke-linecap": "round"}),
                h("path", {"d": "M19 34 Q30 38 41 34", "fill": "none", "stroke": "#FF8FC0", "stroke-width": "3", "stroke-linecap": "round"}),
                h("circle", {"cx": "30", "cy": "38.6", "r": "2.6", "fill": "#D9DEE5", "stroke": "#3E2A1A", "stroke-width": "1"}))] : null)))));
  }
}

preact.render(h(Component, { theme: "cyber" }), document.getElementById("app"));
})();
