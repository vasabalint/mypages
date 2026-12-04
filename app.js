(() => {
  'use strict';

  const STORAGE_KEY = 'menzafood_tray_v1';
  const TAKEAWAY_FEE_PER_ITEM = 150;
  const BUDAPEST_TZ = 'Europe/Budapest';

  const WEEKDAYS = ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek'];

  const ALLERGENS = [
    { id: 'gluten', label: 'Glutén' },
    { id: 'tej', label: 'Tej / Laktóz' },
    { id: 'tojas', label: 'Tojás' },
    { id: 'zeller', label: 'Zeller' },
    { id: 'mustar', label: 'Mustár' },
    { id: 'hal', label: 'Hal' },
    { id: 'szezammag', label: 'Szezámmag' },
    { id: 'diofelek', label: 'Diófélék' },
  ];

  const ALLERGEN_LABEL_MAP = Object.fromEntries(ALLERGENS.map((a) => [a.id, a.label]));

  const OPENING_HOURS = [
    { day: 'Hétfő', hours: '9:00 - 15:00' },
    { day: 'Kedd', hours: '9:00 - 15:00' },
    { day: 'Szerda', hours: '9:00 - 15:00' },
    { day: 'Csütörtök', hours: '9:00 - 15:00' },
    { day: 'Péntek', hours: '9:00 - 15:00' },
    { day: 'Szombat–Vasárnap', hours: 'ZÁRVA', closed: true },
  ];

  // Weekly menu data with split multi-desserts and exact HUF prices
  const WEEKLY_MENU = [
    {
      day: 'Hétfő',
      items: [
        {
          id: 'hetfo-soup',
          category: 'Leves',
          name: 'Tárkonyos csirkeraguleves',
          price: null,
          allergens: ['gluten', 'tej', 'zeller'],
        },
        {
          id: 'hetfo-menu',
          category: 'Menü',
          name: 'Szezámmagos rántott csirkemell, rizi-bizi',
          price: 1890,
          allergens: ['gluten', 'tojas', 'szezammag'],
        },
        {
          id: 'hetfo-fozelek',
          category: 'Főzelék',
          name: 'Zöldbabfőzelék, sült virsli',
          price: 1490,
          allergens: ['gluten', 'tej'],
        },
        {
          id: 'hetfo-main-1',
          category: 'Főétel',
          name: 'Juhtúrós, lila hagymás roston csirkemell, petrezselymes burgonya',
          price: 1890,
          allergens: ['tej'],
        },
        {
          id: 'hetfo-main-2',
          category: 'Főétel',
          name: 'Tejszínes, kukoricás, csirkés penne',
          price: 1790,
          allergens: ['gluten', 'tej'],
        },
        {
          id: 'hetfo-main-3',
          category: 'Főétel',
          name: 'Paradicsomos húsgombóc, főtt burgonya',
          price: 1890,
          allergens: ['gluten', 'tojas'],
        },
        {
          id: 'hetfo-main-4',
          category: 'Főétel',
          name: 'Bakonyi sertéssült, tészta',
          price: 1890,
          allergens: ['gluten', 'tej', 'tojas'],
        },
        {
          id: 'hetfo-dessert-1',
          category: 'Desszert',
          name: 'Rizsfelfújt, baracklekvár',
          price: 890,
          allergens: ['tej', 'tojas'],
        },
      ],
    },
    {
      day: 'Kedd',
      items: [
        {
          id: 'kedd-soup',
          category: 'Leves',
          name: 'Tavaszi zöldborsóleves',
          price: null,
          allergens: ['gluten', 'zeller'],
        },
        {
          id: 'kedd-menu',
          category: 'Menü',
          name: 'Vadas csirkemell tokány, makaróni',
          price: 1890,
          allergens: ['gluten', 'tej', 'tojas', 'mustar', 'zeller'],
        },
        {
          id: 'kedd-fozelek',
          category: 'Főzelék',
          name: 'Paradicsomos káposztafőzelék, sertéssült',
          price: 1490,
          allergens: ['gluten'],
        },
        {
          id: 'kedd-main-1',
          category: 'Főétel',
          name: 'Cordon Bleu, vegyes köret',
          price: 1890,
          allergens: ['gluten', 'tej', 'tojas'],
        },
        {
          id: 'kedd-main-2',
          category: 'Főétel',
          name: 'Thai csirkés spagetti',
          price: 1790,
          allergens: ['gluten'],
        },
        {
          id: 'kedd-main-3',
          category: 'Főétel',
          name: 'Székely káposzta',
          price: 1890,
          allergens: ['gluten', 'tej'],
        },
        {
          id: 'kedd-main-4',
          category: 'Főétel',
          name: 'Burgundi marharagu, burgonyakrokett',
          price: 2190,
          allergens: ['gluten', 'tojas', 'zeller'],
        },
        {
          id: 'kedd-dessert-1',
          category: 'Desszert',
          name: 'Eszterházy szelet',
          price: 890,
          allergens: ['gluten', 'tej', 'tojas', 'diofelek'],
        },
      ],
    },
    {
      day: 'Szerda',
      items: [
        {
          id: 'szerda-soup',
          category: 'Leves',
          name: 'Sertésraguleves',
          price: null,
          allergens: ['gluten', 'zeller'],
        },
        {
          id: 'szerda-menu',
          category: 'Menü',
          name: 'Carbonara spagetti',
          price: 1890,
          allergens: ['gluten', 'tej', 'tojas'],
        },
        {
          id: 'szerda-fozelek',
          category: 'Főzelék',
          name: 'Zöldborsófőzelék, fasírt',
          price: 1490,
          allergens: ['gluten', 'tej', 'tojas'],
        },
        {
          id: 'szerda-main-1',
          category: 'Főétel',
          name: 'Hawaii csirkemell, párolt rizs',
          price: 1890,
          allergens: ['tej'],
        },
        {
          id: 'szerda-main-2',
          category: 'Főétel',
          name: 'Fish & Chips',
          price: 1990,
          allergens: ['gluten', 'hal', 'tojas'],
        },
        {
          id: 'szerda-main-3',
          category: 'Főétel',
          name: 'Csülök pékné módra',
          price: 2190,
          allergens: [],
        },
        {
          id: 'szerda-main-4',
          category: 'Főétel',
          name: 'Mátrai borzas, steak burgonya',
          price: 1890,
          allergens: ['gluten', 'tej', 'tojas'],
        },
        {
          id: 'szerda-dessert-1',
          category: 'Desszert',
          name: 'Somlói galuska',
          price: 890,
          allergens: ['gluten', 'tej', 'tojas', 'diofelek'],
        },
        {
          id: 'szerda-dessert-2',
          category: 'Desszert',
          name: 'Túró kocka',
          price: 890,
          allergens: ['gluten', 'tej', 'tojas'],
        },
      ],
    },
    {
      day: 'Csütörtök',
      items: [
        {
          id: 'csutortok-soup',
          category: 'Leves',
          name: 'Kolbászos burgonyaleves',
          price: null,
          allergens: ['gluten'],
        },
        {
          id: 'csutortok-menu',
          category: 'Menü',
          name: 'Csibe brassói',
          price: 1890,
          allergens: [],
        },
        {
          id: 'csutortok-fozelek',
          category: 'Főzelék',
          name: 'Sárgaborsófőzelék, sült debreceni',
          price: 1490,
          allergens: ['gluten'],
        },
        {
          id: 'csutortok-main-1',
          category: 'Főétel',
          name: 'Körtés, camembertes roston csirkemell, vajas tört burgonya',
          price: 1890,
          allergens: ['tej'],
        },
        {
          id: 'csutortok-main-2',
          category: 'Főétel',
          name: 'Rántott sajt, párolt rizs + tartármártás',
          price: 1890,
          allergens: ['gluten', 'tej', 'tojas', 'mustar'],
        },
        {
          id: 'csutortok-main-3',
          category: 'Főétel',
          name: 'Rakott kelkáposzta',
          price: 1790,
          allergens: ['tej'],
        },
        {
          id: 'csutortok-main-4',
          category: 'Főétel',
          name: 'Sült kacsacomb, hagymás tört burgonya + párolt káposzta',
          price: 2490,
          allergens: [],
        },
        {
          id: 'csutortok-dessert-1',
          category: 'Desszert',
          name: 'Gesztenyés szelet',
          price: 890,
          allergens: ['gluten', 'tej', 'tojas'],
        },
      ],
    },
    {
      day: 'Péntek',
      items: [
        {
          id: 'pentek-soup',
          category: 'Leves',
          name: 'Májgombócleves',
          price: null,
          allergens: ['gluten', 'tojas', 'zeller'],
        },
        {
          id: 'pentek-menu',
          category: 'Menü',
          name: 'Rizses hús',
          price: 1890,
          allergens: [],
        },
        {
          id: 'pentek-fozelek',
          category: 'Főzelék',
          name: 'Füstölt sajtos kelbimbófőzelék, rántott párizsi',
          price: 1490,
          allergens: ['gluten', 'tej', 'tojas'],
        },
        {
          id: 'pentek-main-1',
          category: 'Főétel',
          name: 'Füstölt tarjás, paradicsomos roston csirkemell, kukoricás rizs',
          price: 1890,
          allergens: [],
        },
        {
          id: 'pentek-main-2',
          category: 'Főétel',
          name: 'Juhtúrós sztrapacska',
          price: 1990,
          allergens: ['gluten', 'tej', 'tojas'],
        },
        {
          id: 'pentek-main-3',
          category: 'Főétel',
          name: 'Lecsós szárnyasmáj, főtt burgonya',
          price: 1790,
          allergens: [],
        },
        {
          id: 'pentek-main-4',
          category: 'Főétel',
          name: 'Gyros tál (sült burgonya, kevert saláta, lila hagyma, joghurtos öntet)',
          price: 2190,
          allergens: ['tej'],
        },
        {
          id: 'pentek-dessert-1',
          category: 'Desszert',
          name: 'Lekváros piskótatekercs',
          price: 690,
          allergens: ['gluten', 'tojas'],
        },
        {
          id: 'pentek-dessert-2',
          category: 'Desszert',
          name: 'Orosz krémkocka',
          price: 890,
          allergens: ['gluten', 'tej', 'tojas'],
        },
      ],
    },
  ];

  // Lookup map of all selectable items by id
  const ITEMS_BY_ID = new Map();
  WEEKLY_MENU.forEach((dayObj) => {
    dayObj.items.forEach((item) => {
      ITEMS_BY_ID.set(item.id, { ...item, day: dayObj.day });
    });
  });

  // --- Utilities ---
  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function formatHuf(amount) {
    return `${Number(amount).toLocaleString('hu-HU')} Ft`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getBudapestClock(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: BUDAPEST_TZ,
      weekday: 'short',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date);

    const map = {};
    parts.forEach((p) => {
      if (p.type !== 'literal') map[p.type] = p.value;
    });

    const weekdayMap = {
      Mon: 'Hétfő',
      Tue: 'Kedd',
      Wed: 'Szerda',
      Thu: 'Csütörtök',
      Fri: 'Péntek',
      Sat: 'Szombat',
      Sun: 'Vasárnap',
    };

    const dayName = weekdayMap[map.weekday] || 'Hétfő';
    const hour = Number(map.hour) === 24 ? 0 : Number(map.hour);
    const minute = Number(map.minute);
    const totalMinutes = hour * 60 + minute;
    const isWeekday = WEEKDAYS.includes(dayName);
    const isOpen = isWeekday && totalMinutes >= 9 * 60 && totalMinutes < 15 * 60;

    let statusText = '';
    if (isOpen) {
      statusText = 'Nyitva · Ma 15:00-ig';
    } else if (isWeekday && totalMinutes < 9 * 60) {
      statusText = 'Zárva · Ma 9:00-kor nyit';
    } else if (isWeekday && dayName !== 'Péntek') {
      statusText = 'Zárva · Holnap 9:00-kor nyit';
    } else {
      statusText = 'Zárva · Nyitás: Hétfő 9:00';
    }

    const formattedDate = new Intl.DateTimeFormat('hu-HU', {
      timeZone: BUDAPEST_TZ,
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    }).format(date);

    return {
      dayName,
      isWeekday,
      isOpen,
      statusText,
      formattedDate,
      timeStr: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    };
  }

  function getCategoryClass(category) {
    switch (category) {
      case 'Leves':
        return 'category-badge--soup';
      case 'Menü':
        return 'category-badge--menu';
      case 'Főzelék':
        return 'category-badge--fozelek';
      case 'Főétel':
        return 'category-badge--main';
      case 'Desszert':
        return 'category-badge--dessert';
      default:
        return '';
    }
  }

  // --- Application State ---
  function loadTrayState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { items: {}, takeaway: false };
      const parsed = JSON.parse(raw);
      const validItems = {};
      if (parsed && typeof parsed.items === 'object' && parsed.items !== null) {
        Object.entries(parsed.items).forEach(([id, qty]) => {
          const item = ITEMS_BY_ID.get(id);
          const count = Math.floor(Number(qty));
          if (item && item.price !== null && count > 0) {
            validItems[id] = Math.min(count, 99);
          }
        });
      }
      return {
        items: validItems,
        takeaway: Boolean(parsed && parsed.takeaway),
      };
    } catch {
      return { items: {}, takeaway: false };
    }
  }

  function saveTrayState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          items: state.tray,
          takeaway: state.takeaway,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }

  const initialClock = getBudapestClock();
  const initialTray = loadTrayState();

  const state = {
    viewMode: 'daily', // 'daily' | 'weekly'
    selectedDay: initialClock.isWeekday ? initialClock.dayName : 'Hétfő',
    todayName: initialClock.dayName,
    searchQuery: '',
    selectedCategory: 'ALL',
    excludedAllergens: new Set(),
    allergenPanelOpen: false,
    tray: initialTray.items,
    takeaway: initialTray.takeaway,
    drawerOpen: false,
  };

  // --- DOM References ---
  const els = {
    headerOpenStatus: document.getElementById('header-open-status'),
    mobileOpenStatus: document.getElementById('mobile-open-status'),
    footerOpenStatus: document.getElementById('footer-open-status'),
    budapestDateLine: document.getElementById('budapest-date-line'),
    openingHoursList: document.getElementById('opening-hours-list'),
    copyrightYear: document.getElementById('copyright-year'),

    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    mobileNavPanel: document.getElementById('mobile-nav-panel'),
    mobileIconOpen: document.getElementById('mobile-menu-icon-open'),
    mobileIconClose: document.getElementById('mobile-menu-icon-close'),

    viewDailyBtn: document.getElementById('view-daily-btn'),
    viewWeeklyBtn: document.getElementById('view-weekly-btn'),
    heroPrintBtn: document.getElementById('hero-print-btn'),
    menuPrintBtn: document.getElementById('menu-print-btn'),

    menuSearch: document.getElementById('menu-search'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    categoryChips: document.getElementById('category-chips'),
    allergenToggleBtn: document.getElementById('allergen-toggle-btn'),
    allergenActiveBadge: document.getElementById('allergen-active-badge'),
    allergenPanel: document.getElementById('allergen-panel'),
    allergenOptions: document.getElementById('allergen-options'),
    clearAllergensBtn: document.getElementById('clear-allergens-btn'),
    filterStatusBar: document.getElementById('filter-status-bar'),
    filterResultText: document.getElementById('filter-result-text'),
    resetAllFiltersBtn: document.getElementById('reset-all-filters-btn'),

    dayTabsWrap: document.getElementById('day-tabs-wrap'),
    dayTabs: document.getElementById('day-tabs'),
    menuContainer: document.getElementById('menu-container'),

    headerTrayBtn: document.getElementById('header-tray-btn'),
    headerTrayCount: document.getElementById('header-tray-count'),
    traySummaryBar: document.getElementById('tray-summary-bar'),
    summaryBarDetails: document.getElementById('summary-bar-details'),
    summaryBarTotal: document.getElementById('summary-bar-total'),
    summaryOpenDrawerBtn: document.getElementById('summary-open-drawer-btn'),

    trayBackdrop: document.getElementById('tray-backdrop'),
    trayDrawer: document.getElementById('tray-drawer'),
    trayCloseBtn: document.getElementById('tray-close-btn'),
    trayDrawerBody: document.getElementById('tray-drawer-body'),
    trayDrawerFooter: document.getElementById('tray-drawer-footer'),
    takeawayCheckbox: document.getElementById('takeaway-checkbox'),
    takeawayFeePreview: document.getElementById('takeaway-fee-preview'),
    trayFoodSubtotal: document.getElementById('tray-food-subtotal'),
    trayPackagingRow: document.getElementById('tray-packaging-row'),
    trayPackagingQty: document.getElementById('tray-packaging-qty'),
    trayPackagingSubtotal: document.getElementById('tray-packaging-subtotal'),
    trayGrandTotal: document.getElementById('tray-grand-total'),
    copyTrayBtn: document.getElementById('copy-tray-btn'),
    copyTrayLabel: document.getElementById('copy-tray-label'),
    clearTrayBtn: document.getElementById('clear-tray-btn'),
  };

  // --- Filtering Logic ---
  function itemMatchesFilters(item, dayName) {
    if (state.selectedCategory !== 'ALL' && item.category !== state.selectedCategory) {
      return false;
    }

    if (state.excludedAllergens.size > 0) {
      for (const allergen of item.allergens) {
        if (state.excludedAllergens.has(allergen)) {
          return false;
        }
      }
    }

    const q = normalizeText(state.searchQuery);
    if (q) {
      const haystack = normalizeText(`${item.name} ${item.category} ${dayName}`);
      if (!haystack.includes(q)) {
        return false;
      }
    }

    return true;
  }

  function getFilteredMenuByDay() {
    return WEEKLY_MENU.map((dayObj) => ({
      day: dayObj.day,
      items: dayObj.items.filter((item) => itemMatchesFilters(item, dayObj.day)),
    }));
  }

  function hasActiveFilters() {
    return (
      state.searchQuery.trim() !== '' ||
      state.selectedCategory !== 'ALL' ||
      state.excludedAllergens.size > 0
    );
  }

  // --- Rendering: Budapest Live Clock & Opening Hours ---
  function renderLiveStatus() {
    const clock = getBudapestClock();
    state.todayName = clock.dayName;

    if (els.headerOpenStatus) {
      els.headerOpenStatus.className = `status-pill ${clock.isOpen ? 'is-open' : 'is-closed'}`;
      const labelEl = els.headerOpenStatus.querySelector('.status-label');
      if (labelEl) labelEl.textContent = clock.statusText;
    }

    if (els.mobileOpenStatus) {
      els.mobileOpenStatus.textContent = `Budapest idő (${clock.timeStr}): ${clock.statusText}`;
    }

    if (els.footerOpenStatus) {
      els.footerOpenStatus.className = `footer-status-badge ${clock.isOpen ? 'is-open' : 'is-closed'}`;
      els.footerOpenStatus.textContent = clock.isOpen ? 'Most nyitva' : 'Most zárva';
    }

    if (els.budapestDateLine) {
      const capitalizedDate = clock.formattedDate.charAt(0).toUpperCase() + clock.formattedDate.slice(1);
      els.budapestDateLine.textContent = `Ma: ${capitalizedDate} · Budapest (${clock.timeStr})`;
    }

    if (els.openingHoursList) {
      els.openingHoursList.innerHTML = OPENING_HOURS.map((row) => {
        const isToday =
          row.day === clock.dayName ||
          (row.closed && (clock.dayName === 'Szombat' || clock.dayName === 'Vasárnap'));
        return `
          <li class="hours-row ${isToday ? 'is-today' : ''}">
            <span class="hours-day">
              ${escapeHtml(row.day)}
              ${isToday ? '<span class="hours-today-tag">Ma</span>' : ''}
            </span>
            <span class="hours-time ${row.closed ? 'is-closed' : ''}">${escapeHtml(row.hours)}</span>
          </li>
        `;
      }).join('');
    }
  }

  // --- Rendering: Allergen Pills ---
  function renderAllergenOptions() {
    els.allergenOptions.innerHTML = ALLERGENS.map((allergen) => {
      const excluded = state.excludedAllergens.has(allergen.id);
      return `
        <button
          type="button"
          class="allergen-pill ${excluded ? 'is-excluded' : ''}"
          data-allergen="${allergen.id}"
          aria-pressed="${excluded ? 'true' : 'false'}"
        >
          <span>${excluded ? '✕' : '○'}</span>
          <span>${escapeHtml(allergen.label)} mentes</span>
        </button>
      `;
    }).join('');

    const count = state.excludedAllergens.size;
    if (count > 0) {
      els.allergenActiveBadge.textContent = String(count);
      els.allergenActiveBadge.classList.remove('hidden');
      els.clearAllergensBtn.classList.remove('hidden');
    } else {
      els.allergenActiveBadge.classList.add('hidden');
      els.clearAllergensBtn.classList.add('hidden');
    }
  }

  // --- Rendering: Dish Row ---
  function renderDishRow(item, dayName, showDayTag = false) {
    const qty = state.tray[item.id] || 0;
    const isFeatured = item.category === 'Menü';
    const isSelected = qty > 0;

    const allergensHtml =
      item.allergens.length > 0
        ? item.allergens
            .map((a) => `<span class="allergen-tag">${escapeHtml(ALLERGEN_LABEL_MAP[a] || a)}</span>`)
            .join('')
        : '<span class="allergen-tag">Fő allergénektől mentes*</span>';

    let actionHtml = '';
    if (item.price === null) {
      actionHtml = '<span class="dish-price-note">Ár a pultnál</span>';
    } else if (qty === 0) {
      actionHtml = `
        <span class="dish-price">${formatHuf(item.price)}</span>
        <button
          type="button"
          class="add-tray-btn"
          data-action="add"
          data-item-id="${item.id}"
          aria-label="${escapeHtml(item.name)} hozzáadása a tálcához (${formatHuf(item.price)})"
        >
          + Tálcára
        </button>
      `;
    } else {
      actionHtml = `
        <span class="dish-price">${formatHuf(item.price)}</span>
        <div class="qty-stepper" aria-label="${escapeHtml(item.name)} mennyiség">
          <button
            type="button"
            class="qty-btn"
            data-action="dec"
            data-item-id="${item.id}"
            aria-label="Kevesebb: ${escapeHtml(item.name)}"
          >−</button>
          <span class="qty-value">${qty}</span>
          <button
            type="button"
            class="qty-btn"
            data-action="inc"
            data-item-id="${item.id}"
            aria-label="Több: ${escapeHtml(item.name)}"
          >+</button>
        </div>
      `;
    }

    return `
      <article class="dish-row ${isFeatured ? 'is-featured-menu' : ''} ${isSelected ? 'is-selected' : ''}">
        <div class="dish-main">
          <div class="dish-info">
            <div class="dish-meta-row">
              <span class="category-badge ${getCategoryClass(item.category)}">${escapeHtml(item.category)}</span>
              ${showDayTag ? `<span class="dish-day-pill">${escapeHtml(dayName)}</span>` : ''}
            </div>
            <div class="dish-name">${escapeHtml(item.name)}</div>
            <div class="dish-allergens">${allergensHtml}</div>
          </div>
          <div class="dish-price-col">
            ${actionHtml}
          </div>
        </div>
      </article>
    `;
  }

  // --- Rendering: Menu Hub (Day Tabs + Daily or Weekly View) ---
  function renderMenu() {
    const filteredDays = getFilteredMenuByDay();
    const totalMatches = filteredDays.reduce((sum, d) => sum + d.items.length, 0);
    const activeFilters = hasActiveFilters();
    const isSearchingAcrossAllDays = state.searchQuery.trim() !== '';

    // Filter status bar
    if (activeFilters) {
      els.filterStatusBar.classList.remove('hidden');
      els.filterResultText.textContent = `${totalMatches} találat a teljes 5 napos kínálatban`;
    } else {
      els.filterStatusBar.classList.add('hidden');
    }

    // Search clear button
    els.clearSearchBtn.classList.toggle('hidden', state.searchQuery.length === 0);

    // View toggle buttons
    const isDaily = state.viewMode === 'daily';
    els.viewDailyBtn.classList.toggle('is-active', isDaily);
    els.viewDailyBtn.setAttribute('aria-pressed', String(isDaily));
    els.viewWeeklyBtn.classList.toggle('is-active', !isDaily);
    els.viewWeeklyBtn.setAttribute('aria-pressed', String(!isDaily));

    // Day tabs visibility (shown in daily mode when not searching across all days)
    els.dayTabsWrap.classList.toggle('hidden', !isDaily || isSearchingAcrossAllDays);

    if (isDaily && !isSearchingAcrossAllDays) {
      els.dayTabs.innerHTML = filteredDays
        .map((dayObj) => {
          const isActive = dayObj.day === state.selectedDay;
          const isToday = dayObj.day === state.todayName;
          return `
            <button
              type="button"
              role="tab"
              class="day-tab ${isActive ? 'is-active' : ''}"
              data-day="${dayObj.day}"
              aria-selected="${isActive ? 'true' : 'false'}"
            >
              <span>${escapeHtml(dayObj.day)}</span>
              ${isToday ? '<span class="day-tab-badge">Ma</span>' : ''}
              ${activeFilters ? `<span class="day-tab-count">(${dayObj.items.length})</span>` : ''}
            </button>
          `;
        })
        .join('');
    }

    // Empty state if zero total matches
    if (totalMatches === 0) {
      els.menuContainer.innerHTML = `
        <div class="empty-state">
          <h3>Nincs a szűrésnek megfelelő étel</h3>
          <p>Próbáljon meg más keresőszót, vagy módosítsa a kategória- és allergénszűrőket.</p>
          <button type="button" id="inline-reset-filters" class="btn btn-primary btn-sm">
            Szűrők visszaállítása
          </button>
        </div>
      `;
      const inlineReset = document.getElementById('inline-reset-filters');
      if (inlineReset) {
        inlineReset.addEventListener('click', resetAllFilters);
      }
      return;
    }

    // Cross-day search view inside Daily mode (so searching any dish across the week shows results immediately)
    if (isDaily && isSearchingAcrossAllDays) {
      const matchingDays = filteredDays.filter((d) => d.items.length > 0);
      els.menuContainer.innerHTML = `
        <div class="search-banner">
          Keresési találatok a teljes hét kínálatából: <strong>„${escapeHtml(state.searchQuery.trim())}”</strong> (${totalMatches} fogás)
        </div>
        <div class="weekly-grid">
          ${matchingDays
            .map((dayObj) => {
              const isToday = dayObj.day === state.todayName;
              return `
                <section class="day-card ${isToday ? 'is-today' : ''}" aria-label="${escapeHtml(dayObj.day)} találatok">
                  <div class="day-card-header">
                    <h3>${escapeHtml(dayObj.day)}</h3>
                    ${isToday ? '<span class="today-ribbon">Mai ajánlat</span>' : ''}
                  </div>
                  <div class="day-card-body">
                    ${dayObj.items.map((item) => renderDishRow(item, dayObj.day)).join('')}
                  </div>
                </section>
              `;
            })
            .join('')}
        </div>
      `;
      return;
    }

    // Single-day detailed view
    if (isDaily) {
      const selected = filteredDays.find((d) => d.day === state.selectedDay) || filteredDays[0];
      const isToday = selected.day === state.todayName;

      if (selected.items.length === 0) {
        els.menuContainer.innerHTML = `
          <div class="empty-state">
            <h3>${escapeHtml(selected.day)}: nincs a szűrőnek megfelelő fogás</h3>
            <p>A választott kategória- vagy allergénszűrő alapján ezen a napon nincs találat. Nézze meg a többi napot vagy törölje a szűrőket.</p>
            <button type="button" id="inline-reset-filters" class="btn btn-primary btn-sm">
              Szűrők törlése
            </button>
          </div>
        `;
        const inlineReset = document.getElementById('inline-reset-filters');
        if (inlineReset) {
          inlineReset.addEventListener('click', resetAllFilters);
        }
        return;
      }

      // Group items cleanly by course order
      const groups = [
        { title: 'Leves & Napi Menü', cats: ['Leves', 'Menü'] },
        { title: 'Főzelék', cats: ['Főzelék'] },
        { title: 'Választható Főételek', cats: ['Főétel'] },
        { title: 'Házi Desszertek', cats: ['Desszert'] },
      ];

      const groupsHtml = groups
        .map((group) => {
          const groupItems = selected.items.filter((i) => group.cats.includes(i.category));
          if (groupItems.length === 0) return '';
          return `
            <div class="menu-group">
              <h4 class="menu-group-title">${escapeHtml(group.title)}</h4>
              <div class="menu-items-list">
                ${groupItems.map((item) => renderDishRow(item, selected.day)).join('')}
              </div>
            </div>
          `;
        })
        .join('');

      els.menuContainer.innerHTML = `
        <section class="daily-view-shell ${isToday ? 'is-today' : ''}" aria-label="${escapeHtml(selected.day)} részletes menü">
          <div class="daily-header">
            <div class="daily-header-title-wrap">
              <h3>${escapeHtml(selected.day)}</h3>
              ${isToday ? '<span class="today-ribbon">Mai ajánlat</span>' : ''}
            </div>
            <span class="daily-header-sub">Kiszolgálás: 9:00 – 15:00 · ${selected.items.length} fogás</span>
          </div>
          <div class="daily-groups">
            ${groupsHtml}
          </div>
        </section>
      `;
      return;
    }

    // Full 5-day weekly grid view
    const visibleDays = activeFilters
      ? filteredDays.filter((d) => d.items.length > 0)
      : filteredDays;

    els.menuContainer.innerHTML = `
      <div class="weekly-grid">
        ${visibleDays
          .map((dayObj) => {
            const isToday = dayObj.day === state.todayName;
            return `
              <section class="day-card ${isToday ? 'is-today' : ''}" aria-label="${escapeHtml(dayObj.day)} kínálat">
                <div class="day-card-header">
                  <h3>${escapeHtml(dayObj.day)}</h3>
                  ${isToday ? '<span class="today-ribbon">Mai ajánlat</span>' : ''}
                </div>
                <div class="day-card-body">
                  ${dayObj.items.map((item) => renderDishRow(item, dayObj.day)).join('')}
                </div>
              </section>
            `;
          })
          .join('')}
      </div>
    `;
  }

  // --- Rendering: Ebédkalkulátor (Tray Summary Bar & Slide-over Drawer) ---
  function computeTrayTotals() {
    const entries = [];
    let totalQty = 0;
    let foodSubtotal = 0;

    WEEKLY_MENU.forEach((dayObj) => {
      dayObj.items.forEach((item) => {
        const qty = state.tray[item.id] || 0;
        if (qty > 0 && item.price !== null) {
          const lineTotal = item.price * qty;
          totalQty += qty;
          foodSubtotal += lineTotal;
          entries.push({
            ...item,
            day: dayObj.day,
            qty,
            lineTotal,
          });
        }
      });
    });

    const packagingFee = state.takeaway ? totalQty * TAKEAWAY_FEE_PER_ITEM : 0;
    const grandTotal = foodSubtotal + packagingFee;

    return {
      entries,
      totalQty,
      foodSubtotal,
      packagingFee,
      grandTotal,
    };
  }

  function renderTray() {
    const { entries, totalQty, foodSubtotal, packagingFee, grandTotal } = computeTrayTotals();

    // Header badge
    els.headerTrayCount.textContent = String(totalQty);

    // Sticky summary bar
    if (totalQty > 0) {
      els.traySummaryBar.classList.remove('hidden');
      document.body.classList.add('has-tray-bar');
      els.summaryBarDetails.textContent = state.takeaway
        ? `${totalQty} adag · elviteles csomagolással`
        : `${totalQty} adag · helyben fogyasztás`;
      els.summaryBarTotal.textContent = formatHuf(grandTotal);
    } else {
      els.traySummaryBar.classList.add('hidden');
      document.body.classList.remove('has-tray-bar');
    }

    // Drawer body
    if (entries.length === 0) {
      els.trayDrawerBody.innerHTML = `
        <div class="tray-empty">
          <strong>A tálcád még üres</strong>
          <p>Válassz a heti menü fogásai közül a „+ Tálcára” gombbal az ebéd árához és az elviteles csomagolás kiszámításához.</p>
        </div>
      `;
      els.trayDrawerFooter.classList.add('hidden');
    } else {
      els.trayDrawerFooter.classList.remove('hidden');
      els.trayDrawerBody.innerHTML = `
        <div class="tray-items-list">
          ${entries
            .map(
              (entry) => `
              <div class="tray-item">
                <div class="tray-item-top">
                  <div>
                    <div class="tray-item-day">${escapeHtml(entry.day)} · ${escapeHtml(entry.category)}</div>
                    <div class="tray-item-name">${escapeHtml(entry.name)}</div>
                  </div>
                  <button
                    type="button"
                    class="tray-remove-btn"
                    data-tray-action="remove"
                    data-item-id="${entry.id}"
                    aria-label="${escapeHtml(entry.name)} eltávolítása"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M3 6h18" />
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    </svg>
                  </button>
                </div>
                <div class="tray-item-bottom">
                  <div class="qty-stepper">
                    <button type="button" class="qty-btn" data-tray-action="dec" data-item-id="${entry.id}" aria-label="Kevesebb">−</button>
                    <span class="qty-value">${entry.qty}</span>
                    <button type="button" class="qty-btn" data-tray-action="inc" data-item-id="${entry.id}" aria-label="Több">+</button>
                  </div>
                  <span class="tray-item-price">${formatHuf(entry.lineTotal)}</span>
                </div>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    }

    // Drawer footer totals
    els.takeawayCheckbox.checked = state.takeaway;
    els.takeawayFeePreview.textContent = formatHuf(totalQty * TAKEAWAY_FEE_PER_ITEM);
    els.trayFoodSubtotal.textContent = formatHuf(foodSubtotal);
    els.trayPackagingRow.classList.toggle('hidden', !state.takeaway || totalQty === 0);
    els.trayPackagingQty.textContent = String(totalQty);
    els.trayPackagingSubtotal.textContent = formatHuf(packagingFee);
    els.trayGrandTotal.textContent = formatHuf(grandTotal);
  }

  // --- Tray Mutation Helpers ---
  function updateTrayItem(itemId, delta) {
    const item = ITEMS_BY_ID.get(itemId);
    if (!item || item.price === null) return;
    const current = state.tray[itemId] || 0;
    const next = Math.max(0, Math.min(99, current + delta));
    if (next === 0) {
      delete state.tray[itemId];
    } else {
      state.tray[itemId] = next;
    }
    saveTrayState();
    renderMenu();
    renderTray();
  }

  function removeTrayItem(itemId) {
    delete state.tray[itemId];
    saveTrayState();
    renderMenu();
    renderTray();
  }

  function clearTray() {
    state.tray = {};
    saveTrayState();
    renderMenu();
    renderTray();
  }

  function setDrawerOpen(open) {
    state.drawerOpen = open;
    els.trayDrawer.classList.toggle('hidden', !open);
    els.trayBackdrop.classList.toggle('hidden', !open);
    els.headerTrayBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('drawer-open', open);

    if (open) {
      els.trayCloseBtn.focus();
    }
  }

  // --- Clipboard Export ---
  async function copyTrayToClipboard() {
    const { entries, totalQty, foodSubtotal, packagingFee, grandTotal } = computeTrayTotals();
    if (entries.length === 0) return;

    const lines = [
      'MenzaFood — Ebédrendelési / Kalkulátor lista',
      '2151 Fót, Csaba utca 16. · Tel: +36 1 234 5678',
      '----------------------------------------',
      ...entries.map(
        (e) => `• [${e.day}] ${e.name} — ${e.qty} db × ${formatHuf(e.price)} = ${formatHuf(e.lineTotal)}`
      ),
      '----------------------------------------',
      `Ételek összege: ${formatHuf(foodSubtotal)}`,
    ];

    if (state.takeaway) {
      lines.push(`Elviteles csomagolás (${totalQty} × 150 Ft): ${formatHuf(packagingFee)}`);
    } else {
      lines.push('Fogyasztás: Helyben (csomagolás nélkül)');
    }

    lines.push(`Végösszeg: ${formatHuf(grandTotal)}`);
    const text = lines.join('\n');

    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(ta);
    }

    if (copied) {
      els.copyTrayLabel.textContent = 'Vágólapra másolva!';
      setTimeout(() => {
        els.copyTrayLabel.textContent = 'Lista másolása vágólapra';
      }, 2400);
    }
  }

  // --- Filter Reset & Print ---
  function resetAllFilters() {
    state.searchQuery = '';
    state.selectedCategory = 'ALL';
    state.excludedAllergens.clear();
    els.menuSearch.value = '';
    Array.from(els.categoryChips.querySelectorAll('.chip-btn')).forEach((btn) => {
      const isAll = btn.dataset.category === 'ALL';
      btn.classList.toggle('is-active', isAll);
      btn.setAttribute('aria-pressed', String(isAll));
    });
    renderAllergenOptions();
    renderMenu();
  }

  let prePrintViewSnapshot = null;
  function prepareForFullWeekPrint() {
    if (prePrintViewSnapshot) return;
    prePrintViewSnapshot = {
      viewMode: state.viewMode,
      searchQuery: state.searchQuery,
      selectedCategory: state.selectedCategory,
      excludedAllergens: new Set(state.excludedAllergens),
    };
    state.viewMode = 'weekly';
    state.searchQuery = '';
    state.selectedCategory = 'ALL';
    state.excludedAllergens.clear();
    renderMenu();
  }

  function restoreAfterPrint() {
    if (!prePrintViewSnapshot) return;
    state.viewMode = prePrintViewSnapshot.viewMode;
    state.searchQuery = prePrintViewSnapshot.searchQuery;
    state.selectedCategory = prePrintViewSnapshot.selectedCategory;
    state.excludedAllergens = prePrintViewSnapshot.excludedAllergens;
    prePrintViewSnapshot = null;
    renderAllergenOptions();
    renderMenu();
  }

  function triggerPrint() {
    prepareForFullWeekPrint();
    window.print();
    // Fallback restore for browsers that don't fire afterprint reliably
    setTimeout(restoreAfterPrint, 500);
  }

  // --- Event Listeners ---
  function bindEvents() {
    // Mobile menu toggle
    els.mobileMenuToggle.addEventListener('click', () => {
      const isOpen = els.mobileNavPanel.classList.toggle('hidden') === false;
      els.mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
      els.mobileIconOpen.classList.toggle('hidden', isOpen);
      els.mobileIconClose.classList.toggle('hidden', !isOpen);
    });

    els.mobileNavPanel.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        els.mobileNavPanel.classList.add('hidden');
        els.mobileMenuToggle.setAttribute('aria-expanded', 'false');
        els.mobileIconOpen.classList.remove('hidden');
        els.mobileIconClose.classList.add('hidden');
      }
    });

    // View mode toggle
    els.viewDailyBtn.addEventListener('click', () => {
      state.viewMode = 'daily';
      renderMenu();
    });

    els.viewWeeklyBtn.addEventListener('click', () => {
      state.viewMode = 'weekly';
      renderMenu();
    });

    // Print triggers
    els.heroPrintBtn.addEventListener('click', triggerPrint);
    els.menuPrintBtn.addEventListener('click', triggerPrint);
    window.addEventListener('beforeprint', prepareForFullWeekPrint);
    window.addEventListener('afterprint', restoreAfterPrint);

    // Search
    els.menuSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderMenu();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      els.menuSearch.value = '';
      els.menuSearch.focus();
      renderMenu();
    });

    // Category chips
    els.categoryChips.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip-btn');
      if (!btn) return;
      const cat = btn.dataset.category;
      state.selectedCategory = cat;
      Array.from(els.categoryChips.querySelectorAll('.chip-btn')).forEach((b) => {
        const active = b.dataset.category === cat;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderMenu();
    });

    // Collapsible allergen filter
    els.allergenToggleBtn.addEventListener('click', () => {
      state.allergenPanelOpen = !state.allergenPanelOpen;
      els.allergenToggleBtn.setAttribute('aria-expanded', String(state.allergenPanelOpen));
      els.allergenPanel.classList.toggle('hidden', !state.allergenPanelOpen);
    });

    els.allergenOptions.addEventListener('click', (e) => {
      const pill = e.target.closest('.allergen-pill');
      if (!pill) return;
      const allergenId = pill.dataset.allergen;
      if (state.excludedAllergens.has(allergenId)) {
        state.excludedAllergens.delete(allergenId);
      } else {
        state.excludedAllergens.add(allergenId);
      }
      renderAllergenOptions();
      renderMenu();
    });

    els.clearAllergensBtn.addEventListener('click', () => {
      state.excludedAllergens.clear();
      renderAllergenOptions();
      renderMenu();
    });

    els.resetAllFiltersBtn.addEventListener('click', resetAllFilters);

    // Day tabs
    els.dayTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.day-tab');
      if (!tab) return;
      state.selectedDay = tab.dataset.day;
      renderMenu();
    });

    // Menu item add / stepper delegation
    els.menuContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const { action, itemId } = btn.dataset;
      if (action === 'add' || action === 'inc') {
        updateTrayItem(itemId, 1);
      } else if (action === 'dec') {
        updateTrayItem(itemId, -1);
      }
    });

    // Tray drawer open/close
    els.headerTrayBtn.addEventListener('click', () => setDrawerOpen(!state.drawerOpen));
    els.summaryOpenDrawerBtn.addEventListener('click', () => setDrawerOpen(true));
    els.trayCloseBtn.addEventListener('click', () => setDrawerOpen(false));
    els.trayBackdrop.addEventListener('click', () => setDrawerOpen(false));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.drawerOpen) {
          setDrawerOpen(false);
        } else if (!els.mobileNavPanel.classList.contains('hidden')) {
          els.mobileNavPanel.classList.add('hidden');
          els.mobileMenuToggle.setAttribute('aria-expanded', 'false');
          els.mobileIconOpen.classList.remove('hidden');
          els.mobileIconClose.classList.add('hidden');
        }
      }
    });

    // Tray drawer body actions
    els.trayDrawerBody.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tray-action]');
      if (!btn) return;
      const { trayAction, itemId } = btn.dataset;
      if (trayAction === 'inc') {
        updateTrayItem(itemId, 1);
      } else if (trayAction === 'dec') {
        updateTrayItem(itemId, -1);
      } else if (trayAction === 'remove') {
        removeTrayItem(itemId);
      }
    });

    // Takeaway packaging toggle
    els.takeawayCheckbox.addEventListener('change', (e) => {
      state.takeaway = e.target.checked;
      saveTrayState();
      renderTray();
    });

    // Clipboard & Clear
    els.copyTrayBtn.addEventListener('click', copyTrayToClipboard);
    els.clearTrayBtn.addEventListener('click', clearTray);
  }

  // --- Initialization ---
  function init() {
    if (els.copyrightYear) {
      els.copyrightYear.textContent = String(new Date().getFullYear());
    }
    renderLiveStatus();
    renderAllergenOptions();
    renderMenu();
    renderTray();
    bindEvents();

    // Keep Budapest open/closed status live every 30s
    setInterval(renderLiveStatus, 30000);
  }

  init();
})();
