(() => {
  "use strict";

  const STORAGE_KEY = "rapzzstore_orders_v1";

  const GAMES = [
    {
      slug: "mobile-legends",
      name: "Mobile Legends",
      initials: "ML",
      publisher: "Moonton",
      category: "MOBA",
      currency: "Diamonds",
      image: "https://play-lh.googleusercontent.com/D8r13ijO9c-0_1N-CP4d63mR1w6YhDuR2mBQUl27ELJAx0sKdaKtM5vCUnSLODKBVzUx7rZ9cW4Ir9jYiufsSQ",
      hasServerId: true,
      userIdLabel: "User ID",
      userIdPlaceholder: "Contoh: 123456789",
      serverIdLabel: "Server / Zone ID",
      serverIdPlaceholder: "Contoh: 1234",
      accountHint: "Masukkan User ID dan Server ID (angka di dalam tanda kurung).",
      idHelp: [
        "Buka <strong>Mobile Legends</strong> dan masuk ke lobi utama.",
        "Ketuk <strong>foto profil</strong> di pojok kiri atas.",
        "Lihat angka di bawah nickname, contoh: <strong>123456789 (1234)</strong>.",
        "Isi <strong>123456789</strong> ke User ID dan <strong>1234</strong> ke Server ID."
      ],
      nominals: [
        { id: "ml-86", label: "86 Diamonds", bonus: "78 + 8", price: 20000 },
        { id: "ml-172", label: "172 Diamonds", bonus: "156 + 16", price: 40000 },
        { id: "ml-257", label: "257 Diamonds", bonus: "234 + 23", price: 60000 },
        { id: "ml-344", label: "344 Diamonds", bonus: "312 + 32", price: 80000 },
        { id: "ml-514", label: "514 Diamonds", bonus: "468 + 46", price: 118000 },
        { id: "ml-wdp", label: "Weekly Diamond Pass", bonus: "Best Value", price: 28000 }
      ]
    },
    {
      slug: "free-fire",
      name: "Free Fire",
      initials: "FF",
      publisher: "Garena",
      category: "Battle Royale",
      currency: "Diamonds",
      image: "https://i.pinimg.com/236x/8e/f9/4b/8ef94b36360769dcf3ab9699bc961445.jpg",
      hasServerId: false,
      userIdLabel: "Player ID",
      userIdPlaceholder: "Contoh: 163829104",
      accountHint: "Cukup masukkan Player ID Free Fire kamu (tanpa spasi).",
      idHelp: [
        "Buka <strong>Free Fire</strong> dan login ke akunmu.",
        "Ketuk <strong>avatar profil</strong> di pojok kiri atas.",
        "Salin angka <strong>UID</strong> yang tertera di bawah nickname kamu."
      ],
      nominals: [
        { id: "ff-70", label: "70 Diamonds", bonus: "", price: 10000 },
        { id: "ff-140", label: "140 Diamonds", bonus: "", price: 20000 },
        { id: "ff-355", label: "355 Diamonds", bonus: "", price: 50000 },
        { id: "ff-720", label: "720 Diamonds", bonus: "", price: 100000 },
        { id: "ff-mm", label: "Membership Mingguan", bonus: "Hemat", price: 29000 },
        { id: "ff-mb", label: "Membership Bulanan", bonus: "Hemat", price: 86000 }
      ]
    },
    {
      slug: "pubg-mobile",
      name: "PUBG Mobile",
      initials: "PM",
      publisher: "Krafton",
      category: "Battle Royale",
      currency: "UC",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEbsfYYA3Ru42gvVXrgKWZAM_yM_W94s9S83wv1eDAopNAC3qh3kK1h4Oh&s=10",
      hasServerId: false,
      userIdLabel: "Character ID",
      userIdPlaceholder: "Contoh: 5123456789",
      accountHint: "Masukkan Character ID PUBG Mobile region Indonesia.",
      idHelp: [
        "Buka <strong>PUBG Mobile</strong> dan ketuk <strong>ikon profil</strong> di pojok kiri atas.",
        "Masuk ke tab <strong>Informasi Dasar</strong>.",
        "Salin angka <strong>ID</strong> di atas atau di bawah nickname kamu."
      ],
      nominals: [
        { id: "pm-60", label: "60 UC", bonus: "", price: 15000 },
        { id: "pm-325", label: "325 UC", bonus: "300 + 25", price: 75000 },
        { id: "pm-660", label: "660 UC", bonus: "600 + 60", price: 149000 },
        { id: "pm-1800", label: "1800 UC", bonus: "1500 + 300", price: 379000 },
        { id: "pm-3850", label: "3850 UC", bonus: "3000 + 850", price: 749000 }
      ]
    },
    {
      slug: "honor-of-kings",
      name: "Honor of Kings",
      initials: "HOK",
      publisher: "Level Infinite",
      category: "MOBA",
      currency: "Tokens",
      image: "https://garudaku.com/berita/content/images/2025/12/5-Hero-Honor-of-Kings-Paling-Overpowered-yang-Wajib-Dikuasai.webp",
      hasServerId: false,
      userIdLabel: "UID",
      userIdPlaceholder: "Contoh: 1234567890123",
      accountHint: "Masukkan UID Honor of Kings dari halaman profil akun.",
      idHelp: [
        "Buka <strong>Honor of Kings</strong> dan ketuk <strong>avatar</strong> di pojok kiri atas.",
        "Buka menu pengaturan (ikon gerigi) di kanan atas profil.",
        "Pilih <strong>Lihat UID</strong> lalu salin nomor UID kamu."
      ],
      nominals: [
        { id: "hok-80", label: "80 Tokens", bonus: "", price: 16000 },
        { id: "hok-240", label: "240 Tokens", bonus: "", price: 48000 },
        { id: "hok-400", label: "400 Tokens", bonus: "", price: 79000 },
        { id: "hok-560", label: "560 Tokens", bonus: "", price: 109000 },
        { id: "hok-830", label: "830 Tokens", bonus: "800 + 30", price: 159000 },
        { id: "hok-1245", label: "1245 Tokens", bonus: "1200 + 45", price: 239000 }
      ]
    }
  ];

  const PAYMENT_GROUPS = [
    {
      group: "QRIS",
      items: [
        { id: "qris", name: "QRIS", mark: "QRIS", markClass: "pay-mark--qris", fee: 0, note: "Gratis admin", kind: "qris" }
      ]
    },
    {
      group: "E-Wallet",
      items: [
        { id: "dana", name: "DANA", mark: "DANA", markClass: "pay-mark--dana", fee: 500, note: "Admin Rp500", kind: "ewallet", accountPrefix: "0899" },
        { id: "gopay", name: "GoPay", mark: "GOPAY", markClass: "pay-mark--gopay", fee: 500, note: "Admin Rp500", kind: "ewallet", accountPrefix: "0898" }
      ]
    },
    {
      group: "Transfer Bank",
      items: [
        { id: "bank", name: "Transfer Bank (VA)", mark: "BANK", markClass: "pay-mark--bank", fee: 1000, note: "Admin Rp1.000", kind: "bank", accountPrefix: "8801" }
      ]
    }
  ];

  const ALL_PAYMENTS = PAYMENT_GROUPS.flatMap((g) => g.items);

  const MOCK_NAMES = [
    "RakaPutra", "NadiaKuy", "FajarX", "DikaPratama", "SalsaGG",
    "ArifSetia", "BimaSak", "CiciPlay", "RezaNoob", "TegarID",
    "YusufPro", "VinaStar", "AldoWin", "RafiSky", "LinaAce"
  ];

  const STATE = {
    category: "all",
    search: "",
    orderSearch: "",
    selectedGame: null,
    selectedNominalId: null,
    selectedPaymentId: null,
    checkedNickname: "",
    checkedKey: "",
    activeInvoiceId: null,
    timerHandle: null
  };

  // ==================== HELPERS ====================
  const $ = (sel) => document.querySelector(sel);

  function formatRupiah(amount) {
    return "Rp" + new Intl.NumberFormat("id-ID").format(Math.round(amount));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveOrders(orders) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders.slice(0, 30)));
    } catch {
      // Ignore storage quota errors silently in demo mode
    }
  }

  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function generateInvoiceId() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `RPZ-${y}${m}${d}-${rand}`;
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeMockNickname(gameSlug, userId, serverId) {
    const seed = hashString(`${gameSlug}:${userId}:${serverId}`);
    const base = MOCK_NAMES[seed % MOCK_NAMES.length];
    const tag = String((seed >> 5) % 900 + 100);
    return `${base}_${tag}`;
  }

  function makeDemoAccountNumber(payment, invoiceId) {
    const seed = String(hashString(invoiceId)).padStart(10, "0").slice(0, 8);
    if (payment.kind === "ewallet") {
      return `${payment.accountPrefix}-${seed.slice(0, 4)}-${seed.slice(4, 8)}`;
    }
    return `${payment.accountPrefix} ${seed.slice(0, 4)} ${seed.slice(4, 8)}`;
  }

  function makeDemoQrSvg(seedText) {
    const size = 21;
    const cell = 7;
    let seed = hashString(seedText) || 1;
    const nextBit = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return (seed >>> 29) & 1;
    };

    const isFinder = (r, c) => {
      const inTL = r < 7 && c < 7;
      const inTR = r < 7 && c >= size - 7;
      const inBL = r >= size - 7 && c < 7;
      return inTL || inTR || inBL;
    };

    const finderPixel = (r, c) => {
      const lr = r >= size - 7 ? r - (size - 7) : r;
      const lc = c >= size - 7 ? c - (size - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return 1;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return 1;
      return 0;
    };

    let rects = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const on = isFinder(r, c) ? finderPixel(r, c) : nextBit();
        if (on) {
          rects += `<rect x="${c * cell + 7}" y="${r * cell + 7}" width="${cell}" height="${cell}" fill="#10265c"/>`;
        }
      }
    }
    const dim = size * cell + 14;
    return `<svg viewBox="0 0 ${dim} ${dim}" width="168" height="168" role="img" aria-label="Kode QR simulasi">${`<rect width="${dim}" height="${dim}" fill="#ffffff" rx="6"/>`}${rects}</svg>`;
  }

  function copyText(text, label) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`${label} disalin`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`${label} disalin`);
    } catch {
      showToast(`Gagal menyalin ${label}`);
    }
    ta.remove();
  }

  function currencyIconSvg() {
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20M12 21 8.5 9 10 3M12 21l3.5-12L14 3"/></svg>`;
  }

  function statusMeta(status) {
    switch (status) {
      case "paid":
        return { label: "Berhasil", cls: "status-badge--paid" };
      case "processing":
        return { label: "Diproses", cls: "status-badge--processing" };
      case "cancelled":
        return { label: "Dibatalkan", cls: "status-badge--cancelled" };
      default:
        return { label: "Menunggu", cls: "status-badge--pending" };
    }
  }

  function formatCountdown(expiresAt) {
    const diff = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
    const mm = String(Math.floor(diff / 60)).padStart(2, "0");
    const ss = String(diff % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function attachCoverFallback(img, initials) {
    img.addEventListener("error", () => {
      const parent = img.parentElement;
      if (!parent || parent.querySelector(".game-cover-fallback")) return;
      img.remove();
      const fb = document.createElement("div");
      fb.className = "game-cover-fallback";
      fb.textContent = initials;
      parent.appendChild(fb);
    }, { once: true });
  }

  // ==================== CATALOG ====================
  function renderCatalog() {
    const grid = $("#gameGrid");
    const empty = $("#catalogEmpty");
    const countEl = $("#catalogCount");
    const q = STATE.search.trim().toLowerCase();

    const filtered = GAMES.filter((g) => {
      const matchCat = STATE.category === "all" || g.category === STATE.category;
      const matchSearch = !q || g.name.toLowerCase().includes(q) || g.publisher.toLowerCase().includes(q) || g.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    countEl.textContent = `${filtered.length} game tersedia`;

    if (filtered.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = filtered.map((game) => `
      <button type="button" class="game-card" data-slug="${escapeHtml(game.slug)}">
        <div class="game-cover">
          <img src="${escapeHtml(game.image)}" alt="${escapeHtml(game.name)}" loading="lazy">
        </div>
        <div class="game-card-body">
          <span class="game-card-meta">${escapeHtml(game.publisher)} &bull; ${escapeHtml(game.category)}</span>
          <span class="game-card-title">${escapeHtml(game.name)}</span>
          <span class="game-card-footer">
            <span>${escapeHtml(game.currency)}</span>
            <span>Top Up &rarr;</span>
          </span>
        </div>
      </button>
    `).join("");

    grid.querySelectorAll(".game-card").forEach((card) => {
      const slug = card.dataset.slug;
      const game = GAMES.find((g) => g.slug === slug);
      const img = card.querySelector("img");
      if (img && game) attachCoverFallback(img, game.initials);
      card.addEventListener("click", () => {
        window.location.hash = `#checkout/${slug}`;
      });
    });
  }

  // ==================== ORDERS LIST ====================
  function renderOrderRow(order) {
    const meta = statusMeta(order.status);
    const dateStr = new Date(order.createdAt).toLocaleString("id-ID", {
      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit"
    });
    return `
      <button type="button" class="order-row" data-invoice="${escapeHtml(order.id)}">
        <div class="order-row-main">
          <div class="order-row-title">${escapeHtml(order.gameName)} &mdash; ${escapeHtml(order.nominalLabel)}</div>
          <div class="order-row-sub">
            <span class="mono">${escapeHtml(order.id)}</span> &bull; ID ${escapeHtml(order.accountDisplay)} &bull; ${escapeHtml(dateStr)}
          </div>
        </div>
        <div class="order-row-right">
          <span class="order-price">${formatRupiah(order.total)}</span>
          <span class="status-badge ${meta.cls}">${meta.label}</span>
        </div>
      </button>
    `;
  }

  function renderRecentOrders() {
    const orders = loadOrders();
    const panel = $("#recentOrdersPanel");
    const list = $("#recentOrdersList");

    if (orders.length === 0) {
      panel.hidden = true;
      return;
    }

    panel.hidden = false;
    list.innerHTML = orders.slice(0, 3).map(renderOrderRow).join("");
    list.querySelectorAll(".order-row").forEach((btn) => {
      btn.addEventListener("click", () => openInvoiceModal(btn.dataset.invoice));
    });
  }

  function renderAllOrders() {
    const orders = loadOrders();
    const list = $("#allOrdersList");
    const empty = $("#ordersEmpty");
    const emptyText = $("#ordersEmptyText");
    const clearBtn = $("#clearHistoryBtn");
    const q = STATE.orderSearch.trim().toLowerCase();

    clearBtn.hidden = orders.length === 0;

    const filtered = orders.filter((o) => {
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.userId.toLowerCase().includes(q) ||
        o.gameName.toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      list.innerHTML = "";
      empty.hidden = false;
      emptyText.textContent = orders.length === 0
        ? "Belum ada pesanan yang tersimpan di browser ini."
        : `Tidak ada pesanan yang cocok dengan "${STATE.orderSearch}".`;
      return;
    }

    empty.hidden = true;
    list.innerHTML = filtered.map(renderOrderRow).join("");
    list.querySelectorAll(".order-row").forEach((btn) => {
      btn.addEventListener("click", () => openInvoiceModal(btn.dataset.invoice));
    });
  }

  // ==================== CHECKOUT ====================
  function openCheckout(slug) {
    const game = GAMES.find((g) => g.slug === slug);
    if (!game) {
      window.location.hash = "#home";
      return;
    }

    const switchingGame = !STATE.selectedGame || STATE.selectedGame.slug !== game.slug;
    STATE.selectedGame = game;

    if (switchingGame) {
      STATE.selectedNominalId = game.nominals[0].id;
      if (!STATE.selectedPaymentId) STATE.selectedPaymentId = "qris";
      STATE.checkedNickname = "";
      STATE.checkedKey = "";
      $("#userIdInput").value = "";
      $("#serverIdInput").value = "";
      $("#nickResult").textContent = "";
      clearCheckoutErrors();
    }

    // Header card
    const header = $("#checkoutGameHeader");
    header.innerHTML = `
      <div class="game-header-thumb">
        <img src="${escapeHtml(game.image)}" alt="${escapeHtml(game.name)}">
      </div>
      <div class="game-header-info">
        <p>${escapeHtml(game.publisher)} &bull; ${escapeHtml(game.category)}</p>
        <h1>${escapeHtml(game.name)}</h1>
        <span class="game-header-currency">${escapeHtml(game.currency)}</span>
      </div>
    `;
    const thumbImg = header.querySelector("img");
    if (thumbImg) attachCoverFallback(thumbImg, game.initials);

    // Account fields
    $("#accountHint").textContent = game.accountHint;
    const fields = $("#accountFields");
    const serverGroup = $("#serverIdGroup");
    $("label[for='userIdInput']").textContent = game.userIdLabel;
    $("#userIdInput").placeholder = game.userIdPlaceholder;

    if (game.hasServerId) {
      fields.classList.remove("is-single");
      serverGroup.hidden = false;
      $("label[for='serverIdInput']").textContent = game.serverIdLabel;
      $("#serverIdInput").placeholder = game.serverIdPlaceholder;
    } else {
      fields.classList.add("is-single");
      serverGroup.hidden = true;
    }

    // Nominals
    $("#nominalHeading").textContent = `Pilih Nominal ${game.currency}`;
    renderNominals();
    renderPayments();
    updateSummary();
  }

  function renderNominals() {
    const game = STATE.selectedGame;
    if (!game) return;
    const container = $("#nominalList");

    container.innerHTML = game.nominals.map((item) => {
      const selected = STATE.selectedNominalId === item.id;
      return `
        <label class="nominal-item ${selected ? "is-selected" : ""}">
          <input type="radio" name="nominal" value="${escapeHtml(item.id)}" ${selected ? "checked" : ""}>
          <div class="nominal-top">
            <span class="nominal-icon">${currencyIconSvg()}</span>
            <div>
              <span class="nominal-name">${escapeHtml(item.label)}</span>
              ${item.bonus ? `<span class="nominal-bonus">${escapeHtml(item.bonus)}</span>` : ""}
            </div>
          </div>
          <span class="nominal-price">${formatRupiah(item.price)}</span>
        </label>
      `;
    }).join("");

    container.querySelectorAll("input[name='nominal']").forEach((radio) => {
      radio.addEventListener("change", () => {
        STATE.selectedNominalId = radio.value;
        $("#nominalError").hidden = true;
        renderNominals();
        renderPayments();
        updateSummary();
      });
    });
  }

  function renderPayments() {
    const game = STATE.selectedGame;
    const nominal = game ? game.nominals.find((n) => n.id === STATE.selectedNominalId) : null;
    const basePrice = nominal ? nominal.price : 0;
    const container = $("#paymentGroups");

    container.innerHTML = PAYMENT_GROUPS.map((group) => `
      <div>
        <div class="payment-group-label">${escapeHtml(group.group)}</div>
        <div class="payment-list">
          ${group.items.map((pay) => {
            const selected = STATE.selectedPaymentId === pay.id;
            const total = basePrice > 0 ? basePrice + pay.fee : 0;
            return `
              <label class="payment-item ${selected ? "is-selected" : ""}">
                <input type="radio" name="payment" value="${escapeHtml(pay.id)}" ${selected ? "checked" : ""}>
                <span class="payment-left">
                  <span class="pay-mark ${pay.markClass}">${escapeHtml(pay.mark)}</span>
                  <span>
                    <span class="payment-name">${escapeHtml(pay.name)}</span>
                    <span class="payment-fee">${escapeHtml(pay.note)}</span>
                  </span>
                </span>
                <span class="payment-total">${basePrice > 0 ? formatRupiah(total) : "-"}</span>
              </label>
            `;
          }).join("")}
        </div>
      </div>
    `).join("");

    container.querySelectorAll("input[name='payment']").forEach((radio) => {
      radio.addEventListener("change", () => {
        STATE.selectedPaymentId = radio.value;
        $("#paymentError").hidden = true;
        renderPayments();
        updateSummary();
      });
    });
  }

  function getAccountValues() {
    const game = STATE.selectedGame;
    const userId = $("#userIdInput").value.trim().replace(/\s+/g, "");
    const serverId = game && game.hasServerId ? $("#serverIdInput").value.trim().replace(/\s+/g, "") : "";
    const display = game && game.hasServerId
      ? (userId && serverId ? `${userId} (${serverId})` : userId)
      : userId;
    return { userId, serverId, display, key: `${game ? game.slug : ""}:${userId}:${serverId}` };
  }

  function updateSummary() {
    const game = STATE.selectedGame;
    if (!game) return;
    const { display, key } = getAccountValues();
    const nominal = game.nominals.find((n) => n.id === STATE.selectedNominalId);
    const payment = ALL_PAYMENTS.find((p) => p.id === STATE.selectedPaymentId);

    const subtotal = nominal ? nominal.price : 0;
    const fee = nominal && payment ? payment.fee : 0;
    const total = subtotal + fee;

    $("#sumGame").textContent = game.name;
    $("#sumAccount").textContent = display || "Belum diisi";

    if (STATE.checkedNickname && STATE.checkedKey === key) {
      $("#sumNickRow").hidden = false;
      $("#sumNick").textContent = STATE.checkedNickname;
    } else {
      $("#sumNickRow").hidden = true;
    }

    $("#sumItem").textContent = nominal ? nominal.label : "Belum dipilih";
    $("#sumPayment").textContent = payment ? payment.name : "Belum dipilih";
    $("#sumSubtotal").textContent = formatRupiah(subtotal);
    $("#sumFee").textContent = formatRupiah(fee);
    $("#sumTotal").textContent = formatRupiah(total);
    $("#mobileTotal").textContent = formatRupiah(total);
  }

  function clearCheckoutErrors() {
    $("#accountError").hidden = true;
    $("#nominalError").hidden = true;
    $("#paymentError").hidden = true;
  }

  function validateAccountOnly() {
    const game = STATE.selectedGame;
    const { userId, serverId } = getAccountValues();
    if (!/^\d{5,15}$/.test(userId)) {
      return `${game.userIdLabel} harus berupa 5–15 digit angka.`;
    }
    if (game.hasServerId && !/^\d{2,6}$/.test(serverId)) {
      return `${game.serverIdLabel} harus berupa 2–6 digit angka.`;
    }
    return "";
  }

  function handleCheckNickname() {
    const err = validateAccountOnly();
    const nickEl = $("#nickResult");
    const accErr = $("#accountError");

    if (err) {
      STATE.checkedNickname = "";
      STATE.checkedKey = "";
      nickEl.textContent = "";
      accErr.textContent = err;
      accErr.hidden = false;
      updateSummary();
      return;
    }

    accErr.hidden = true;
    const { userId, serverId, key } = getAccountValues();
    const nick = makeMockNickname(STATE.selectedGame.slug, userId, serverId);
    STATE.checkedNickname = nick;
    STATE.checkedKey = key;
    nickEl.className = "nick-result";
    nickEl.textContent = `Ditemukan: ${nick}`;
    updateSummary();
  }

  function handleSubmitOrder() {
    clearCheckoutErrors();
    const game = STATE.selectedGame;
    if (!game) return;

    const accErrMsg = validateAccountOnly();
    const nominal = game.nominals.find((n) => n.id === STATE.selectedNominalId);
    const payment = ALL_PAYMENTS.find((p) => p.id === STATE.selectedPaymentId);

    let firstInvalid = null;
    if (accErrMsg) {
      const el = $("#accountError");
      el.textContent = accErrMsg;
      el.hidden = false;
      firstInvalid = $("#userIdInput");
    }
    if (!nominal) {
      const el = $("#nominalError");
      el.textContent = "Pilih salah satu nominal terlebih dahulu.";
      el.hidden = false;
      if (!firstInvalid) firstInvalid = el;
    }
    if (!payment) {
      const el = $("#paymentError");
      el.textContent = "Pilih metode pembayaran terlebih dahulu.";
      el.hidden = false;
      if (!firstInvalid) firstInvalid = el;
    }

    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      if (typeof firstInvalid.focus === "function") firstInvalid.focus({ preventScroll: true });
      return;
    }

    const { userId, serverId, display, key } = getAccountValues();
    const nick = STATE.checkedKey === key && STATE.checkedNickname
      ? STATE.checkedNickname
      : makeMockNickname(game.slug, userId, serverId);

    const id = generateInvoiceId();
    const order = {
      id,
      gameSlug: game.slug,
      gameName: game.name,
      userId,
      serverId,
      accountDisplay: display,
      nickname: nick,
      nominalId: nominal.id,
      nominalLabel: nominal.label,
      paymentId: payment.id,
      paymentName: payment.name,
      paymentKind: payment.kind,
      paymentAccount: makeDemoAccountNumber(payment, id),
      contact: $("#contactInput").value.trim(),
      subtotal: nominal.price,
      fee: payment.fee,
      total: nominal.price + payment.fee,
      status: "pending",
      createdAt: Date.now(),
      expiresAt: Date.now() + 15 * 60 * 1000
    };

    const orders = loadOrders();
    orders.unshift(order);
    saveOrders(orders);
    renderRecentOrders();
    openInvoiceModal(order.id);
  }

  // ==================== INVOICE MODAL ====================
  function updateOrderStatus(invoiceId, status) {
    const orders = loadOrders();
    const target = orders.find((o) => o.id === invoiceId);
    if (!target) return null;
    target.status = status;
    if (status === "paid") target.paidAt = Date.now();
    saveOrders(orders);
    renderRecentOrders();
    if (!$("#view-pesanan").hidden) renderAllOrders();
    return target;
  }

  function renderInvoiceContent(order) {
    const statusLabel = $("#invoiceStatusLabel");
    const title = $("#invoiceTitle");
    const body = $("#invoiceBody");
    const meta = statusMeta(order.status);

    statusLabel.textContent = `Status: ${meta.label}`;
    title.textContent = order.status === "paid" ? "Struk Pembayaran Demo" : "Selesaikan Pembayaran";

    let paymentWidget = "";
    if (order.status === "pending") {
      if (order.paymentKind === "qris") {
        paymentWidget = `
          <div class="qris-panel">
            <span class="qris-caption">QRIS &mdash;transfer</span>
            ${makeDemoQrSvg(order.id)}
            <p class="panel-desc">Scan sebelum 5 menit.</p>
          </div>
        `;
      } else {
        const label = order.paymentKind === "ewallet" ? `Nomor ${order.paymentName} (Demo)` : "No. Virtual Account (Demo)";
        paymentWidget = `
          <div class="va-panel">
            <div>
              <div class="va-label">${escapeHtml(label)}</div>
              <div class="va-number">${escapeHtml(order.paymentAccount)}</div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="copyVaBtn">Salin</button>
          </div>
        `;
      }
    } else if (order.status === "processing") {
      paymentWidget = `
        <div class="invoice-box" style="text-align:center;">
          <p><strong>Memproses pengiriman item...</strong></p>
          <p class="panel-desc">Simulasi verifikasi otomatis sedang berjalan.</p>
        </div>
      `;
    } else if (order.status === "paid") {
      paymentWidget = `
        <div class="success-banner">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
          <span>Pembayaran berhasil &mdash; terkirim.</span>
        </div>
      `;
    } else if (order.status === "cancelled") {
      paymentWidget = `
        <div class="field-error" style="margin-top:0;margin-bottom:1rem;">Pesanan ini telah dibatalkan.</div>
      `;
    }

    let actionsHtml = "";
    if (order.status === "pending") {
      actionsHtml = `
        <div class="invoice-actions">
          <button type="button" class="btn btn-primary btn-block" id="simulatePayBtn">Sudah Bayar</button>
          <div class="invoice-actions-row">
            <button type="button" class="btn btn-danger-outline btn-sm" id="cancelOrderBtn">Batalkan</button>
            <button type="button" class="btn btn-outline btn-sm" id="copyInvoiceBtn">Salin Invoice</button>
          </div>
        </div>
      `;
    } else {
      actionsHtml = `
        <div class="invoice-actions">
          <div class="invoice-actions-row">
            <button type="button" class="btn btn-outline btn-sm" id="copyInvoiceBtn">Salin No. Invoice</button>
            <button type="button" class="btn btn-navy btn-sm" id="buyAgainBtn">Beli Lagi</button>
          </div>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="invoice-box">
        <div class="invoice-id-row">
          <span class="invoice-code">${escapeHtml(order.id)}</span>
          ${order.status === "pending" ? `<span class="invoice-timer mono" id="invoiceCountdown">${formatCountdown(order.expiresAt)}</span>` : `<span class="status-badge ${meta.cls}">${meta.label}</span>`}
        </div>
        <dl class="summary-rows" style="margin-bottom:0;">
          <div><dt>Game</dt><dd>${escapeHtml(order.gameName)}</dd></div>
          <div><dt>Akun</dt><dd class="mono">${escapeHtml(order.accountDisplay)}</dd></div>
          <div><dt>Nickname</dt><dd>${escapeHtml(order.nickname)}</dd></div>
          <div><dt>Item</dt><dd>${escapeHtml(order.nominalLabel)}</dd></div>
          <div><dt>Metode</dt><dd>${escapeHtml(order.paymentName)}</dd></div>
          ${order.contact ? `<div><dt>Kontak</dt><dd>${escapeHtml(order.contact)}</dd></div>` : ""}
          <div class="summary-divider"></div>
          <div class="summary-total"><dt>Total</dt><dd class="mono">${formatRupiah(order.total)}</dd></div>
        </dl>
      </div>

      ${paymentWidget}
      ${actionsHtml}
    `;

    const copyVa = $("#copyVaBtn");
    if (copyVa) copyVa.addEventListener("click", () => copyText(order.paymentAccount.replace(/\s|-/g, ""), "Nomor pembayaran"));

    const copyInv = $("#copyInvoiceBtn");
    if (copyInv) copyInv.addEventListener("click", () => copyText(order.id, "Nomor invoice"));

    const simBtn = $("#simulatePayBtn");
    if (simBtn) {
      simBtn.addEventListener("click", () => {
        const processing = updateOrderStatus(order.id, "processing");
        if (processing) renderInvoiceContent(processing);
        clearInterval(STATE.timerHandle);
        setTimeout(() => {
          const paid = updateOrderStatus(order.id, "paid");
          if (paid && STATE.activeInvoiceId === order.id && !$("#invoiceModal").hidden) {
            renderInvoiceContent(paid);
            showToast("Transaksi simulasi berhasil");
          }
        }, 1000);
      });
    }

    const cancelBtn = $("#cancelOrderBtn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        clearInterval(STATE.timerHandle);
        const cancelled = updateOrderStatus(order.id, "cancelled");
        if (cancelled) renderInvoiceContent(cancelled);
        showToast("Pesanan dibatalkan");
      });
    }

    const againBtn = $("#buyAgainBtn");
    if (againBtn) {
      againBtn.addEventListener("click", () => {
        closeInvoiceModal();
        window.location.hash = `#checkout/${order.gameSlug}`;
      });
    }
  }

  function openInvoiceModal(invoiceId) {
    const order = loadOrders().find((o) => o.id === invoiceId);
    if (!order) return;

    STATE.activeInvoiceId = invoiceId;
    renderInvoiceContent(order);
    $("#invoiceModal").hidden = false;

    clearInterval(STATE.timerHandle);
    if (order.status === "pending") {
      STATE.timerHandle = setInterval(() => {
        const el = $("#invoiceCountdown");
        if (!el || $("#invoiceModal").hidden) {
          clearInterval(STATE.timerHandle);
          return;
        }
        el.textContent = formatCountdown(order.expiresAt);
      }, 1000);
    }
  }

  function closeInvoiceModal() {
    clearInterval(STATE.timerHandle);
    STATE.activeInvoiceId = null;
    $("#invoiceModal").hidden = true;
  }

  // ==================== ID HELP MODAL ====================
  function openIdHelpModal() {
    const game = STATE.selectedGame;
    if (!game) return;
    $("#idHelpTitle").textContent = `Cara Cek ID ${game.name}`;
    $("#idHelpBody").innerHTML = `
      <ol class="id-help-list">
        ${game.idHelp.map((step) => `<li>${step}</li>`).join("")}
      </ol>
    `;
    $("#idHelpModal").hidden = false;
  }

  // ==================== ROUTING ====================
  function setActiveNav(key) {
    document.querySelectorAll("#navLinks a").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.nav === key);
    });
  }

  function closeMobileNav() {
    $("#navLinks").classList.remove("is-open");
    $("#navToggle").setAttribute("aria-expanded", "false");
  }

  function showView(viewId) {
    $("#view-home").hidden = viewId !== "home";
    $("#view-checkout").hidden = viewId !== "checkout";
    $("#view-pesanan").hidden = viewId !== "pesanan";
  }

  function handleRoute() {
    closeMobileNav();
    const hash = window.location.hash || "#home";

    if (hash.startsWith("#checkout/")) {
      const slug = hash.replace("#checkout/", "").trim();
      showView("checkout");
      setActiveNav("home");
      openCheckout(slug);
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (hash === "#pesanan") {
      showView("pesanan");
      setActiveNav("pesanan");
      renderAllOrders();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    showView("home");
    renderRecentOrders();

    if (hash === "#cara-topup" || hash === "#bantuan") {
      setActiveNav(hash.slice(1));
      const target = document.getElementById(hash.slice(1));
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
      return;
    }

    setActiveNav("home");
    if (hash === "#home") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  // ==================== INIT ====================
  function initHeroVideo() {
    const video = $("#heroVideo");
    const wrapper = $("#heroMedia");
    if (!video || !wrapper) return;
    video.addEventListener("loadeddata", () => {
      wrapper.classList.add("has-video");
    }, { once: true });
    video.addEventListener("error", () => {
      wrapper.remove();
    }, { once: true });
  }

  function bindEvents() {
    // Mobile nav
    $("#navToggle").addEventListener("click", () => {
      const links = $("#navLinks");
      const open = links.classList.toggle("is-open");
      $("#navToggle").setAttribute("aria-expanded", String(open));
    });

    // Search catalog
    const searchInput = $("#searchInput");
    const searchClear = $("#searchClear");
    $("#searchForm").addEventListener("submit", (e) => e.preventDefault());
    searchInput.addEventListener("input", () => {
      STATE.search = searchInput.value;
      searchClear.hidden = !STATE.search;
      renderCatalog();
    });
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      STATE.search = "";
      searchClear.hidden = true;
      renderCatalog();
      searchInput.focus();
    });

    // Category tabs
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        STATE.category = tab.dataset.category;
        document.querySelectorAll(".filter-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderCatalog();
      });
    });

    $("#resetFilterBtn").addEventListener("click", () => {
      STATE.category = "all";
      STATE.search = "";
      searchInput.value = "";
      searchClear.hidden = true;
      document.querySelectorAll(".filter-tab").forEach((t) => {
        const active = t.dataset.category === "all";
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderCatalog();
    });

    // Checkout live inputs
    ["#userIdInput", "#serverIdInput"].forEach((sel) => {
      $(sel).addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");
        $("#accountError").hidden = true;
        const { key } = getAccountValues();
        if (STATE.checkedKey !== key) {
          $("#nickResult").textContent = "";
        }
        updateSummary();
      });
    });

    $("#checkNickBtn").addEventListener("click", handleCheckNickname);
    $("#btnBeli").addEventListener("click", handleSubmitOrder);
    $("#btnBeliMobile").addEventListener("click", handleSubmitOrder);

    // Orders search & clear
    $("#orderSearchForm").addEventListener("submit", (e) => e.preventDefault());
    $("#orderSearchInput").addEventListener("input", (e) => {
      STATE.orderSearch = e.target.value;
      renderAllOrders();
    });
    $("#clearHistoryBtn").addEventListener("click", () => {
      saveOrders([]);
      renderAllOrders();
      renderRecentOrders();
      showToast("Riwayat pesanan dihapus");
    });

    // Modals
    $("#closeInvoiceBtn").addEventListener("click", closeInvoiceModal);
    $("#invoiceModal").addEventListener("click", (e) => {
      if (e.target.id === "invoiceModal") closeInvoiceModal();
    });

    $("#openIdHelpBtn").addEventListener("click", openIdHelpModal);
    $("#closeIdHelpBtn").addEventListener("click", () => { $("#idHelpModal").hidden = true; });
    $("#idHelpModal").addEventListener("click", (e) => {
      if (e.target.id === "idHelpModal") $("#idHelpModal").hidden = true;
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("#invoiceModal").hidden) closeInvoiceModal();
        if (!$("#idHelpModal").hidden) $("#idHelpModal").hidden = true;
      }
    });

    window.addEventListener("hashchange", handleRoute);
  }

  initHeroVideo();
  renderCatalog();
  bindEvents();
  handleRoute();
})();
