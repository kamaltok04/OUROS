/* ==========================================================================
   OUROS PROTOCOL — MULTI-PAGE APPLICATION LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- Highlight Active Page Navigation Link ---
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinksList = document.querySelectorAll('.nav-link');

  navLinksList.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // --- Minimalist SVG Icons Registry for Popup ---
  const CATEGORY_ICONS = {
    'real-estate': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
    'commodities': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>`,
    'infrastructure': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    'art': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`,
    'equipment': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,
    'invoices': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`
  };

  // --- Asset Data Registry ---
  const ASSET_DATA = {
    'real-estate': {
      title: 'Real Estate Tokenization',
      category: 'REAL ESTATE PROPERTY',
      desc: 'By transforming tangible assets into programmable digital tokens, OUROS enables efficient ownership management, seamless asset transfer, and global accessibility.',
      apy: '8.4%',
      settlement: 'Instant (T+0)',
      verification: 'Property Registry + Oracle'
    },
    'commodities': {
      title: 'Commodities Vault',
      category: 'COMMODITIES & METALS',
      desc: 'On-chain proof of physical reserves stored in institutional grade vaults with tokenized fractional transferability.',
      apy: '6.2%',
      settlement: 'Instant (T+0)',
      verification: 'Vault Audit & IoT Sensor'
    },
    'infrastructure': {
      title: 'Infrastructure Bonds',
      category: 'INFRASTRUCTURE ASSETS',
      desc: 'Tokenized green bonds and solar/wind energy generation facilities generating verifiable carbon credits and yield.',
      apy: '10.5%',
      settlement: 'Instant (T+0)',
      verification: 'Satellite + Meter Oracle'
    },
    'art': {
      title: 'Art & Collectibles',
      category: 'ART & COLLECTIBLES',
      desc: 'Authenticated museum-grade art tokens with insured physical custody and fractional secondary market trading.',
      apy: '12.1%',
      settlement: 'Instant (T+0)',
      verification: 'NFC Chip & Museum Audit'
    },
    'equipment': {
      title: 'Equipment Leasing',
      category: 'INDUSTRIAL EQUIPMENT',
      desc: 'Tokenization of high-value industrial machinery, aircraft engines, and maritime shipping containers.',
      apy: '9.0%',
      settlement: 'Instant (T+0)',
      verification: 'GPS Telematics Oracle'
    },
    'invoices': {
      title: 'Supply Chain Invoices',
      category: 'TRADE FINANCE INVOICES',
      desc: 'Institutional trade finance invoices pooled for short-term automated liquidity and automated escrow settlement.',
      apy: '7.8%',
      settlement: 'Instant (T+0)',
      verification: 'ERP Smart Contract Integration'
    }
  };

  // --- Toast Notification Helper ---
  const toast = document.getElementById('toast');
  function showToast(message, duration = 3000) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  // --- Modal Managers ---
  const assetModal = document.getElementById('assetModal');
  const calcModal = document.getElementById('calcModal');
  const whitepaperModal = document.getElementById('whitepaperModal');

  function openModal(modalElement) {
    if (modalElement) modalElement.classList.add('active');
  }

  function closeModal(modalElement) {
    if (modalElement) modalElement.classList.remove('active');
  }

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', (e) => {
      closeModal(e.target.closest('.modal-overlay'));
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  // --- Hero Asset Nodes Interaction ---
  const assetNodes = document.querySelectorAll('.asset-node');
  const assetModalTitle = document.getElementById('assetModalTitle');
  const assetModalDesc = document.getElementById('assetModalDesc');
  const assetCategoryTag = document.getElementById('assetCategoryTag');
  const assetApy = document.getElementById('assetApy');
  const assetSettlement = document.getElementById('assetSettlement');
  const assetVerification = document.getElementById('assetVerification');
  const assetModalIconBox = document.getElementById('assetModalIconBox');

  function updateAssetModal(assetKey) {
    const data = ASSET_DATA[assetKey] || ASSET_DATA['real-estate'];
    const iconSvg = CATEGORY_ICONS[assetKey] || CATEGORY_ICONS['real-estate'];

    if (assetModalTitle) assetModalTitle.textContent = data.title;
    if (assetModalDesc) assetModalDesc.textContent = data.desc;
    if (assetCategoryTag) assetCategoryTag.textContent = data.category;
    if (assetApy) assetApy.textContent = data.apy;
    if (assetSettlement) assetSettlement.textContent = data.settlement;
    if (assetVerification) assetVerification.textContent = data.verification;
    if (assetModalIconBox) assetModalIconBox.innerHTML = iconSvg;
  }

  assetNodes.forEach(node => {
    node.addEventListener('click', () => {
      const assetKey = node.getAttribute('data-asset');
      updateAssetModal(assetKey);
      openModal(assetModal);
    });
  });

  // Main Hub Click
  const mainCoreHub = document.getElementById('mainCoreHub');
  if (mainCoreHub) {
    mainCoreHub.addEventListener('click', () => {
      showToast(' OUROS Core Protocol Layer Active on Robinhood Network');
    });
  }

  // Footer Links Modal
  document.querySelectorAll('.footer-modal-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const type = link.getAttribute('data-type');
      updateAssetModal(type);
      openModal(assetModal);
    });
  });

  // Simulate Asset button
  const simulateAssetBtn = document.getElementById('simulateAssetBtn');
  if (simulateAssetBtn) {
    simulateAssetBtn.addEventListener('click', () => {
      closeModal(assetModal);
      openModal(calcModal);
    });
  }

  // Whitepaper buttons
  const whitepaperBtn = document.getElementById('whitepaperBtn');
  const footerWhitepaper = document.getElementById('footerWhitepaper');
  if (whitepaperBtn) whitepaperBtn.addEventListener('click', () => openModal(whitepaperModal));
  if (footerWhitepaper) footerWhitepaper.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(whitepaperModal);
  });

  const downloadWpBtn = document.getElementById('downloadWpBtn');
  if (downloadWpBtn) {
    downloadWpBtn.addEventListener('click', () => {
      showToast(' Downloading OUROS Protocol Specification PDF...');
      setTimeout(() => closeModal(whitepaperModal), 1000);
    });
  }

  // CTAs -> Open RWA Simulator
  const exploreNavBtn = document.getElementById('exploreNavBtn');
  const exploreMainBtn = document.getElementById('exploreMainBtn');
  const ctaExploreBtn = document.getElementById('ctaExploreBtn');

  [exploreNavBtn, exploreMainBtn, ctaExploreBtn].forEach(btn => {
    if (btn) btn.addEventListener('click', () => openModal(calcModal));
  });

  const loginBtn = document.getElementById('loginBtn');
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      showToast(' Connecting Web3 Wallet...');
    });
  }

  // --- Calculator Live Calculation ---
  const assetTypeSelect = document.getElementById('assetTypeSelect');
  const assetValueInput = document.getElementById('assetValueInput');
  const resTokenCount = document.getElementById('resTokenCount');
  const confirmSimulateBtn = document.getElementById('confirmSimulateBtn');

  function updateCalculator() {
    if (!assetValueInput || !resTokenCount) return;
    const val = parseFloat(assetValueInput.value) || 0;
    resTokenCount.textContent = `${val.toLocaleString('en-US')} Tokens ($1.00 / token)`;
  }

  if (assetValueInput) assetValueInput.addEventListener('input', updateCalculator);
  if (assetTypeSelect) assetTypeSelect.addEventListener('change', updateCalculator);

  if (confirmSimulateBtn) {
    confirmSimulateBtn.addEventListener('click', () => {
      const val = parseFloat(assetValueInput.value) || 0;
      const typeText = assetTypeSelect.options[assetTypeSelect.selectedIndex].text;
      showToast(` ${val.toLocaleString('en-US')} ${typeText} Tokens Created Successfully.`);
      closeModal(calcModal);
    });
  }

  // --- Introduction Orbital Stage Chips ---
  const orbitNodes = document.querySelectorAll('.orbit-node');
  orbitNodes.forEach(node => {
    node.addEventListener('click', () => {
      const stageName = node.querySelector('.node-chip')?.textContent || 'Stage';
      showToast(` Protocol Lifecycle: ${stageName}`);
    });
  });

  // --- Mobile Navigation ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
  }

});
