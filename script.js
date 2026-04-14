<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes, viewport-fit=cover">
  <title>Дымный Папа | Ритуал появления</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700&display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    /* начальный фон страницы — тёмно-серый (чтобы не было вспышки) */
    body {
      background: #1a1a1f;
      color: #ffffff;
      font-family: 'Inter', sans-serif;
      line-height: 1.5;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* СЦЕНА ПОЯВЛЕНИЯ: тёмно-серый фон, логотип в центре */
    .intro-scene {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #1a1a1f;
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 1s ease-out, visibility 1s ease-out;
    }

    .intro-scene.fade-out {
      opacity: 0;
      visibility: hidden;
    }

    .center-logo {
      width: 130px;
      height: 130px;
      object-fit: contain;
      border-radius: 50%;
      filter: drop-shadow(0 0 20px rgba(255, 100, 70, 0.7));
      animation: gentleBreathing 1.1s ease-in-out infinite alternate;
      transform: scale(1);
    }

    @keyframes gentleBreathing {
      0% { transform: scale(0.95); opacity: 0.9; filter: drop-shadow(0 0 8px #ff6644);}
      100% { transform: scale(1.08); opacity: 1; filter: drop-shadow(0 0 28px #ff4422);}
    }

    /* облако пара (дыма) — частицы */
    .vapor-cloud-layer {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 10001;
      overflow: hidden;
    }

    .vapor-particle {
      position: absolute;
      background: radial-gradient(circle, rgba(200, 160, 140, 0.65) 0%, rgba(110, 70, 60, 0.4) 60%, transparent 100%);
      border-radius: 50%;
      filter: blur(32px);
      opacity: 0;
      animation: vaporRise 1.8s ease-out forwards;
    }

    @keyframes vaporRise {
      0% { opacity: 0.7; transform: translateY(0) scale(0.4);}
      100% { opacity: 0; transform: translateY(-180px) scale(2.6);}
    }

    /* летающий логотип (дубль) */
    .flying-logo {
      position: fixed;
      z-index: 10002;
      width: 110px;
      height: 110px;
      object-fit: contain;
      border-radius: 50%;
      filter: drop-shadow(0 0 25px #ff6633);
      pointer-events: none;
      transition: all 1.2s cubic-bezier(0.2, 0.85, 0.3, 1.2);
    }

    /* основной контент изначально скрыт (прозрачен) */
    .main-content {
      opacity: 0;
      transition: opacity 0.7s ease;
    }
    .main-content.visible {
      opacity: 1;
    }

    /* ГЛОБАЛЬНЫЙ СТИЛЬ САЙТА (полностью адаптивный) */
    .app-layout {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 16px;
    }
    @media (min-width: 768px) {
      .app-layout { padding: 0 28px; }
    }
    .header-wrapper {
      display: flex;
      justify-content: center;
      margin: 20px 0 24px 0;
    }
    @media (min-width: 768px) {
      .header-wrapper { margin: 28px 0 36px 0; }
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 18px;
      background: #0a0a0ccc;
      backdrop-filter: blur(10px);
      border-radius: 60px;
      border: 1px solid #3a2a2a;
      gap: 16px;
      flex-wrap: wrap;
      width: auto;
      min-width: 280px;
    }
    @media (min-width: 480px) {
      header { padding: 10px 26px; gap: 26px; }
    }
    @media (min-width: 768px) {
      header { padding: 12px 34px; gap: 48px; }
    }
    .logo {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .logo-img {
      width: 90px;
      height: 90px;
      object-fit: contain;
      border-radius: 50%;
      transition: filter 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1);
    }
    @media (min-width: 768px) {
      .logo-img { width: 100px; height: 100px; }
    }
    /* свечение логотипа по расписанию */
    .logo.glow .logo-img {
      filter: drop-shadow(0 0 6px #ff5555) drop-shadow(0 0 14px #ff3333) drop-shadow(0 0 22px #ff1111);
    }
    .logo.no-glow .logo-img {
      filter: drop-shadow(0 0 0px rgba(255,68,68,0));
    }
    @keyframes gentleBlink {
      0% { filter: drop-shadow(0 0 0px #ff5555) drop-shadow(0 0 0px #ff3333); opacity: 0.9; }
      15% { filter: drop-shadow(0 0 12px #ff6666) drop-shadow(0 0 20px #ff4444) drop-shadow(0 0 30px #ff2222); opacity: 1; }
      30% { filter: drop-shadow(0 0 4px #ff5555) drop-shadow(0 0 8px #ff3333); opacity: 0.95; }
      45% { filter: drop-shadow(0 0 14px #ff6666) drop-shadow(0 0 22px #ff4444) drop-shadow(0 0 34px #ff2222); opacity: 1; }
      60% { filter: drop-shadow(0 0 2px #ff5555) drop-shadow(0 0 5px #ff3333); opacity: 0.9; }
      75% { filter: drop-shadow(0 0 16px #ff7777) drop-shadow(0 0 26px #ff5555) drop-shadow(0 0 38px #ff3333); opacity: 1; }
      90% { filter: drop-shadow(0 0 6px #ff5555) drop-shadow(0 0 12px #ff3333); opacity: 0.95; }
      100% { filter: drop-shadow(0 0 0px #ff5555) drop-shadow(0 0 0px #ff3333); opacity: 1; }
    }
    .logo.blinking-transition .logo-img {
      animation: gentleBlink 0.5s ease-in-out 10;
    }
    .title {
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 2px;
      color: #fff;
      text-transform: uppercase;
      white-space: nowrap;
    }
    @media (min-width: 480px) { .title { font-size: 18px; letter-spacing: 2.5px; } }
    @media (min-width: 768px) { .title { font-size: 20px; } }
    .header-links { display: flex; gap: 12px; flex-shrink: 0; }
    @media (min-width: 480px) { .header-links { gap: 18px; } }
    .header-links a {
      color: #cc9999;
      text-decoration: none;
      font-size: 12px;
      font-weight: 500;
      transition: color 0.2s;
      white-space: nowrap;
    }
    .header-links a:hover { color: white; }

    .main-grid {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    @media (min-width: 900px) {
      .main-grid { flex-direction: row; gap: 40px; align-items: flex-start; }
    }
    .brand-sidebar {
      width: 100%;
      background: #0d0d10;
      border-radius: 24px;
      padding: 16px;
      border: 1px solid #3a2a2a;
      max-height: 300px;
      overflow-y: auto;
    }
    @media (min-width: 900px) {
      .brand-sidebar {
        width: 280px;
        max-height: calc(100vh - 140px);
        position: sticky;
        top: 24px;
        padding: 20px 16px;
      }
    }
    .brand-sidebar h3 {
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 1px;
      color: #cc8888;
      margin-bottom: 16px;
      border-bottom: 1px solid #3a2a2a;
      padding-bottom: 8px;
    }
    .brand-group { margin-bottom: 20px; }
    .brand-group-title {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      color: #aa7a6a;
      margin-bottom: 10px;
      padding-left: 4px;
    }
    .brand-list {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      gap: 6px;
    }
    @media (min-width: 900px) {
      .brand-list { flex-direction: column; flex-wrap: nowrap; gap: 5px; }
    }
    .brand-item {
      background: transparent;
      border: none;
      color: #ddb6b6;
      padding: 6px 12px;
      text-align: left;
      font-size: 12px;
      border-radius: 12px;
      cursor: pointer;
      display: inline-flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;
      width: auto;
    }
    @media (min-width: 900px) {
      .brand-item { width: 100%; padding: 8px 12px; font-size: 13px; }
    }
    .brand-item:hover { background: #2a1a1a; color: white; }
    .brand-item.active-brand { background: #4a2a2a; color: white; font-weight: 500; }
    .brand-counter {
      font-size: 10px;
      background: #1f1212;
      padding: 2px 6px;
      border-radius: 20px;
      color: #cc8888;
    }
    .container { flex: 1; min-width: 0; }
    .search { margin-bottom: 20px; }
    .search input {
      width: 100%;
      padding: 12px 16px;
      background: #0d0d10;
      border: 1px solid #3a2a2a;
      color: white;
      border-radius: 30px;
      font-size: 14px;
      outline: none;
    }
    @media (min-width: 768px) { .search input { max-width: 380px; } }
    .search input:focus { border-color: #aa5555; box-shadow: 0 0 8px rgba(170,85,85,0.3); }
    .categories {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      padding-bottom: 20px;
      border-bottom: 1px solid #2a1a1a;
      margin-bottom: 20px;
    }
    .categories a {
      padding: 6px 16px;
      background: transparent;
      border: 1px solid #3a2a2a;
      color: #ddb6b6;
      border-radius: 40px;
      font-size: 12px;
      transition: all 0.2s;
      text-decoration: none;
    }
    .categories a:hover { border-color: #aa5555; background: #2a1a1a; color: white; transform: translateY(-2px); }
    .section { padding: 20px 0 12px 0; }
    .section h2 { font-size: 18px; font-weight: 600; margin-bottom: 16px; letter-spacing: -0.3px; }
    @media (max-width: 600px) { .section h2 { font-size: 16px; } }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 18px;
    }
    @media (min-width: 480px) { .grid { gap: 22px; } }
    @media (min-width: 768px) { .grid { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 26px; } }
    .product-card-wrapper { position: relative; }
    .product {
      background: #0d0d10;
      border: 1px solid #2a1a1a;
      padding: 12px;
      border-radius: 20px;
      transition: transform 0.12s cubic-bezier(0.2,0.9,0.4,1.1), box-shadow 0.2s;
      box-shadow: 0 4px 12px rgba(0,0,0,0.4);
      cursor: pointer;
      transform-style: preserve-3d;
    }
    .product:hover { border-color: #cc6666; box-shadow: 0 12px 24px rgba(200,60,40,0.3); }
    .product img {
      width: 100%;
      height: 130px;
      object-fit: cover;
      border-radius: 16px;
      background: #1a1212;
      margin-bottom: 10px;
    }
    @media (min-width: 480px) { .product img { height: 150px; } }
    @media (min-width: 768px) { .product img { height: 170px; } }
    .product p { font-size: 13px; font-weight: 500; text-align: center; color: #fff; }
    .hidden { display: none !important; }
    footer {
      margin-top: 50px;
      padding: 20px 0;
      text-align: center;
      color: #aa7a6a;
      font-size: 12px;
      border-top: 1px solid #2a1a1a;
    }
    @media (max-width: 768px) {
      .product:active { transform: scale(0.97); }
      .brand-item:active { background: #2a1a1a; }
    }
  </style>
</head>
<body>

<!-- СЦЕНА ПОЯВЛЕНИЯ: логотип в центре на тёмно-сером фоне -->
<div id="introScene" class="intro-scene">
  <img id="centerLogo" class="center-logo" src="Airbrush-BG-CHANGER-1776126239274.jpg" alt="Логотип">
</div>

<!-- слой для частиц пара -->
<div id="vaporLayer" class="vapor-cloud-layer"></div>

<!-- ОСНОВНОЙ КОНТЕНТ САЙТА (изначально скрыт) -->
<div class="main-content" id="mainContent">
  <div class="app-layout">
    <div class="header-wrapper">
      <header>
        <div class="logo" id="logoContainer">
          <img class="logo-img" id="staticLogo" src="Airbrush-BG-CHANGER-1776126239274.jpg" alt="Логотип">
        </div>
        <div class="title">ДЫМНЫЙ ПАПА</div>
        <div class="header-links">
          <a href="#">Контакты</a>
          <a href="#">Магазины</a>
        </div>
      </header>
    </div>
    <div class="main-grid">
      <aside class="brand-sidebar" id="brandSidebar">
        <h3>ПРОИЗВОДИТЕЛИ</h3>
        <div id="brandGroupsContainer"></div>
      </aside>
      <div class="container">
        <div class="search">
          <input type="text" id="searchInput" placeholder="Поиск товаров или брендов...">
        </div>
        <div class="categories">
          <a href="#liquids">Жидкости</a>
          <a href="#pods">Под-системы</a>
          <a href="#disposables">Одноразки</a>
          <a href="#coils">Картриджи</a>
        </div>
        <div class="section" id="liquids"><h2>Жидкости</h2><div class="grid" id="gridLiquids"></div></div>
        <div class="section" id="pods"><h2>Под-системы</h2><div class="grid" id="gridPods"></div></div>
        <div class="section" id="disposables"><h2>Одноразовые устройства</h2><div class="grid" id="gridDisposables"></div></div>
        <div class="section" id="coils"><h2>Картриджи / Испарители</h2><div class="grid" id="gridCoils"></div></div>
        <footer>© 2026 Дымный Папа</footer>
      </div>
    </div>
  </div>
</div>

<script>
  // ====================== 1. РИТУАЛ ПОЯВЛЕНИЯ =======================
  const introScene = document.getElementById('introScene');
  const centerLogoImg = document.getElementById('centerLogo');
  const mainContent = document.getElementById('mainContent');
  const staticLogo = document.getElementById('staticLogo');
  const logoContainer = document.getElementById('logoContainer');
  const vaporLayer = document.getElementById('vaporLayer');

  // получаем финальные координаты логотипа в шапке
  function getFinalLogoRect() {
    if (!logoContainer) return null;
    const rect = logoContainer.getBoundingClientRect();
    return { x: rect.left + rect.width/2, y: rect.top + rect.height/2, width: rect.width, height: rect.height };
  }

  // генерация пара (дыма)
  function generateVapor() {
    for (let i = 0; i < 45; i++) {
      const particle = document.createElement('div');
      particle.classList.add('vapor-particle');
      const size = Math.random() * 70 + 40;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.bottom = Math.random() * 50 + '%';
      particle.style.animationDelay = Math.random() * 0.6 + 's';
      particle.style.animationDuration = 1.4 + Math.random() * 0.8 + 's';
      vaporLayer.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove());
    }
  }

  // запуск полёта логотипа + плавная смена фона (через удаление introScene)
  function startFlyingAndTransition() {
    const finalRect = getFinalLogoRect();
    if (!finalRect) {
      // fallback: просто скрыть сцену и показать контент
      introScene.classList.add('fade-out');
      mainContent.classList.add('visible');
      return;
    }

    // временно скрываем статический логотип в шапке, чтобы не мешал
    staticLogo.style.opacity = '0';
    
    // создаём летающую копию логотипа из центральной позиции
    const flyingImg = document.createElement('img');
    flyingImg.src = "Airbrush-BG-CHANGER-1776126239274.jpg";
    flyingImg.className = 'flying-logo';
    flyingImg.style.left = '50%';
    flyingImg.style.top = '50%';
    flyingImg.style.transform = 'translate(-50%, -50%) scale(1.05)';
    flyingImg.style.width = '120px';
    flyingImg.style.height = '120px';
    document.body.appendChild(flyingImg);
    
    // добавляем финальный мощный пар
    generateVapor();
    
    // после короткой задержки начинаем полёт
    requestAnimationFrame(() => {
      flyingImg.style.left = `${finalRect.x}px`;
      flyingImg.style.top = `${finalRect.y}px`;
      flyingImg.style.transform = 'translate(-50%, -50%) scale(0.96)';
      flyingImg.style.filter = 'drop-shadow(0 0 12px #ffaa77)';
      flyingImg.style.width = '100px';
      flyingImg.style.height = '100px';
    });
    
    // по окончании полёта: убираем летающий лого, показываем статический, скрываем intro-сцену и показываем контент
    flyingImg.addEventListener('transitionend', () => {
      flyingImg.remove();
      staticLogo.style.opacity = '1';
      // плавное появление основного контента
      mainContent.classList.add('visible');
      // fade-out для интро-сцены (фон плавно меняется на основной, так как исчезает тёмно-серый слой)
      introScene.classList.add('fade-out');
      setTimeout(() => {
        if (introScene.parentNode) introScene.style.display = 'none';
      }, 1000);
    }, { once: true });
  }

  // Запуск ритуала: логотип виден в центре 1.1 секунды, затем появляется дым, через 0.4 сек логотип летит
  function startCeremony() {
    // Через 1.2 секунды после появления центрального логотипа начинаем выдыхать пар и полёт
    setTimeout(() => {
      generateVapor();    // выдыхается пар
      setTimeout(() => {
        startFlyingAndTransition();  // логотип летит на место
      }, 420);
    }, 1100);
  }

  // ========== 2. ОСНОВНАЯ ЛОГИКА ТОВАРОВ, ФИЛЬТРЫ ==========
  const productsData = {
    liquids: [
      { name: "Bjorn", brand: "Bjorn", img: "жидкости/joker.jpg" },
      { name: "Podonki", brand: "Podonki", img: "жидкости/joker.jpg" },
      { name: "Axylinet", brand: "Axylinet", img: "жидкости/joker.jpg" },
      { name: "Ачонет?", brand: "Ачонет?", img: "жидкости/joker.jpg" },
      { name: "Hotspot", brand: "Hotspot", img: "жидкости/joker.jpg" },
      { name: "Skala", brand: "Skala", img: "жидкости/joker.jpg" },
      { name: "Dual", brand: "Dual", img: "жидкости/joker.jpg" },
      { name: "DABBLER", brand: "Dabbler", img: "жидкости/joker.jpg" },
      { name: "Husky", brand: "Husky", img: "жидкости/joker.jpg" }
    ],
    pods: [
      { name: "Vaporesso XROS", brand: "Vaporesso", img: "Устройства/xros5.jpg" },
      { name: "Aegis", brand: "GeekVape", img: "Устройства/xros5.jpg" },
      { name: "Pasito", brand: "Smoant", img: "Устройства/xros5.jpg" },
      { name: "Minican", brand: "Vaporesso", img: "Устройства/xros5.jpg" },
      { name: "Charon", brand: "Smoant", img: "Устройства/xros5.jpg" },
      { name: "VOOPOO", brand: "VOOPOO", img: "Устройства/xros5.jpg" }
    ],
    disposables: [
      { name: "Bjorn One", brand: "Bjorn", img: "ОдноразовыеУстройства/lostmary.jpg" },
      { name: "Lost Mary", brand: "Lost Mary", img: "ОдноразовыеУстройства/lostmary.jpg" },
      { name: "Geek Bar", brand: "Geek Bar", img: "ОдноразовыеУстройства/lostmary.jpg" },
      { name: "Maskking", brand: "Maskking", img: "ОдноразовыеУстройства/lostmary.jpg" },
      { name: "Husky Bar", brand: "Husky", img: "ОдноразовыеУстройства/lostmary.jpg" },
      { name: "ICEBBERG", brand: "ICEBBERG", img: "ОдноразовыеУстройства/lostmary.jpg" },
      { name: "Puffmi", brand: "Puffmi", img: "ОдноразовыеУстройства/lostmary.jpg" }
    ],
    coils: [
      { name: "XROS Mesh", brand: "Vaporesso", img: "cartridges/xros.jpg" },
      { name: "Brusko Minikan", brand: "Brusko", img: "cartridges/brusko.jpg" },
      { name: "Pasito Coils", brand: "Smoant", img: "cartridges/pasito.jpg" },
      { name: "Charon Coils", brand: "Smoant", img: "cartridges/charon.jpg" },
      { name: "Aegis Boost", brand: "GeekVape", img: "cartridges/aegiscoil.jpg" }
    ]
  };

  let currentBrandFilter = null;

  function getGroupedBrands() {
    const groups = {
      liquids: { title: "Жидкости", brands: new Map() },
      pods: { title: "Устройства", brands: new Map() },
      disposables: { title: "Одноразки", brands: new Map() },
      coils: { title: "Картриджи", brands: new Map() }
    };
    for (let cat in productsData) {
      productsData[cat].forEach(product => {
        const brand = product.brand;
        if (brand && groups[cat]) {
          const count = groups[cat].brands.get(brand) || 0;
          groups[cat].brands.set(brand, count + 1);
        }
      });
    }
    return groups;
  }

  function renderBrandSidebar() {
    const groups = getGroupedBrands();
    const container = document.getElementById('brandGroupsContainer');
    if (!container) return;
    container.innerHTML = '';
    const allDiv = document.createElement('div');
    allDiv.className = 'brand-group';
    const allBtn = document.createElement('button');
    const totalItems = Object.values(productsData).flat().length;
    allBtn.className = `brand-item ${currentBrandFilter === null ? 'active-brand' : ''}`;
    allBtn.innerHTML = `<span>Все производители</span><span class="brand-counter">${totalItems}</span>`;
    allBtn.onclick = () => {
      currentBrandFilter = null;
      renderBrandSidebar();
      applyFilters();
    };
    allDiv.appendChild(allBtn);
    container.appendChild(allDiv);
    for (let [catKey, group] of Object.entries(groups)) {
      if (group.brands.size === 0) continue;
      const groupDiv = document.createElement('div');
      groupDiv.className = 'brand-group';
      const titleSpan = document.createElement('div');
      titleSpan.className = 'brand-group-title';
      titleSpan.innerText = group.title;
      groupDiv.appendChild(titleSpan);
      const listDiv = document.createElement('div');
      listDiv.className = 'brand-list';
      const sorted = Array.from(group.brands.entries()).sort((a,b) => a[0].localeCompare(b[0]));
      sorted.forEach(([brand, count]) => {
        const btn = document.createElement('button');
        btn.className = `brand-item ${currentBrandFilter === brand ? 'active-brand' : ''}`;
        btn.innerHTML = `<span>${brand}</span><span class="brand-counter">${count}</span>`;
        btn.onclick = () => {
          currentBrandFilter = brand;
          renderBrandSidebar();
          applyFilters();
        };
        listDiv.appendChild(btn);
      });
      groupDiv.appendChild(listDiv);
      container.appendChild(groupDiv);
    }
  }

  function createProductCard(product) {
    const wrapper = document.createElement('div');
    wrapper.className = 'product-card-wrapper';
    wrapper.setAttribute('data-brand', product.brand);
    wrapper.setAttribute('data-name', product.name.toLowerCase());
    const productDiv = document.createElement('div');
    productDiv.className = 'product';
    const img = document.createElement('img');
    img.src = product.img;
    img.alt = product.name;
    img.onerror = function() { this.style.background = '#1a1212'; };
    const p = document.createElement('p');
    p.innerText = product.name;
    productDiv.appendChild(img);
    productDiv.appendChild(p);
    wrapper.appendChild(productDiv);
    return wrapper;
  }

  function renderAllProducts() {
    const grids = {
      gridLiquids: document.getElementById('gridLiquids'),
      gridPods: document.getElementById('gridPods'),
      gridDisposables: document.getElementById('gridDisposables'),
      gridCoils: document.getElementById('gridCoils')
    };
    for (let cat in productsData) {
      const gridId = `grid${cat.charAt(0).toUpperCase() + cat.slice(1)}`;
      const gridEl = grids[gridId];
      if (gridEl) {
        gridEl.innerHTML = '';
        productsData[cat].forEach(product => gridEl.appendChild(createProductCard(product)));
      }
    }
    applyFilters();
    attach3DEffect();
  }

  function applyFilters() {
    const searchValue = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const wrappers = document.querySelectorAll('.product-card-wrapper');
    wrappers.forEach(wrapper => {
      const brand = wrapper.getAttribute('data-brand');
      const name = wrapper.getAttribute('data-name');
      const matchBrand = !currentBrandFilter || currentBrandFilter === brand;
      const matchSearch = name.includes(searchValue) || (brand && brand.toLowerCase().includes(searchValue));
      if (matchBrand && matchSearch) wrapper.classList.remove('hidden');
      else wrapper.classList.add('hidden');
    });
    document.querySelectorAll('.section').forEach(section => {
      const grid = section.querySelector('.grid');
      if (grid) {
        const visible = grid.querySelectorAll('.product-card-wrapper:not(.hidden)').length;
        section.style.display = visible ? 'block' : 'none';
      }
    });
  }

  function attach3DEffect() {
    const cards = document.querySelectorAll('.product');
    cards.forEach(card => {
      if (card._move) card.removeEventListener('mousemove', card._move);
      if (card._leave) card.removeEventListener('mouseleave', card._leave);
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const xPercent = (x - 0.5) * 2;
        const yPercent = (y - 0.5) * 2;
        const rotateY = xPercent * 16;
        const rotateX = yPercent * -16;
        card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(4px)`;
        card.style.boxShadow = `${xPercent * 8}px ${yPercent * 6}px 20px rgba(200,60,40,0.3)`;
      };
      const onLeave = () => {
        card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        card.style.boxShadow = '0 4px 12px rgba(0,0,0,0.4)';
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      card._move = onMove;
      card._leave = onLeave;
    });
  }

  // расписание свечения логотипа
  let isBlinking = false;
  let blinkTimeout = null;
  function setGlowState(shouldGlow) {
    if (isBlinking) return;
    if (shouldGlow) {
      logoContainer.classList.remove('no-glow');
      logoContainer.classList.add('glow');
    } else {
      logoContainer.classList.remove('glow');
      logoContainer.classList.add('no-glow');
    }
  }
  function startBlinkAndSwitch(finalGlowState) {
    if (blinkTimeout) clearTimeout(blinkTimeout);
    if (isBlinking) logoContainer.classList.remove('blinking-transition');
    logoContainer.classList.remove('glow', 'no-glow');
    logoContainer.classList.add('blinking-transition');
    isBlinking = true;
    blinkTimeout = setTimeout(() => {
      logoContainer.classList.remove('blinking-transition');
      isBlinking = false;
      if (finalGlowState) {
        logoContainer.classList.add('glow');
        logoContainer.classList.remove('no-glow');
      } else {
        logoContainer.classList.add('no-glow');
        logoContainer.classList.remove('glow');
      }
    }, 5000);
  }
  function updateLogoSchedule() {
    const now = new Date();
    const mins = now.getHours()*60 + now.getMinutes();
    const shouldGlow = mins >= 11*60 && mins < 23*60;
    if (now.getHours() === 23 && now.getMinutes() === 0 && !isBlinking) startBlinkAndSwitch(false);
    else if (now.getHours() === 11 && now.getMinutes() === 0 && !isBlinking) startBlinkAndSwitch(true);
    else if (!isBlinking) setGlowState(shouldGlow);
  }
  setInterval(updateLogoSchedule, 30000);
  setTimeout(updateLogoSchedule, 1000);

  // полная инициализация
  function init() {
    renderAllProducts();
    renderBrandSidebar();
    document.getElementById('searchInput')?.addEventListener('input', () => applyFilters());
    startCeremony(); // запуск ритуала появления
  }
  init();
</script>
</body>
</html>