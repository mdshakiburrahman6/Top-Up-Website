/* =========================================================================
   Alif Topup — front-end interactions
   Pure vanilla JS, no build step, no backend calls. All data below is
   placeholder/demo content wired for a static prototype only.
   ========================================================================= */

(() => {
  "use strict";

  /* ----------------------------------------------------------------------
     0. Shared header / footer partials
     Keeps header.html and footer.html as the single source of truth so
     we never duplicate that markup across index.html, product.html, or
     any future page — just drop <div id="header-placeholder"></div> and
     <div id="footer-placeholder"></div> where they belong and this loads
     the rest.

     NOTE: fetch() reads these as real HTTP requests, so this only works
     when the site is served over http(s) — e.g. `php -S localhost:8000`,
     VS Code "Live Server", or any static host. Opening index.html directly
     via file:// will block the fetch due to browser CORS rules.
     ---------------------------------------------------------------------- */
  async function loadPartial(url, placeholderId) {
    const placeholder = document.getElementById(placeholderId);
    if (!placeholder) return; // page doesn't use this partial — skip silently

    try {
      // cache: "no-store" — during development we're editing these files
      // constantly; without this the browser can silently keep serving a
      // stale cached copy even after a hard refresh in some setups (e.g.
      // Live Server). A cache-busting timestamp is added as a belt-and-
      // braces measure on top of the no-store header.
      const response = await fetch(`${url}?v=${Date.now()}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`${url} responded with ${response.status}`);
      const rawHtml = await response.text();

      // header.html/footer.html are full documents wrapping their real
      // content in <div id="partial-root">. Dev servers like VS Code
      // "Live Server" auto-inject a live-reload <script> right before
      // </body> on every .html response — parsing the response and
      // pulling out just #partial-root's innerHTML means that injected
      // snippet (and the <html>/<head>/<body> wrapper itself) never
      // reaches the live page.
      const parsedDoc = new DOMParser().parseFromString(rawHtml, "text/html");
      const root = parsedDoc.getElementById("partial-root");
      placeholder.outerHTML = root ? root.innerHTML : rawHtml;
    } catch (error) {
      console.error(`[partials] Failed to load ${url}:`, error);
      placeholder.innerHTML = `<p class="text-center text-xs text-red-500 py-2">Failed to load ${url}</p>`;
    }
  }

  async function loadPartials() {
    await Promise.all([
      loadPartial("/include/header.html", "header-placeholder"),
      loadPartial("/include/footer.html", "footer-placeholder"),
    ]);
  }

  /* ----------------------------------------------------------------------
     1a. Demo signed-in user
     Static placeholder only — no real authentication exists yet. Once a
     login system is built, replace this object with the actual session
     data (e.g. fetched from a PHP endpoint after login).
     ---------------------------------------------------------------------- */
  const demoUser = {
    name: "Md Shakibur Rahman",
    email: "mdshakiburrahman448@gmail.com",
    avatar: "https://placehold.co/48x48/22d3ee/0b1130?text=U",
  };

  /* ----------------------------------------------------------------------
     1b. Demo profile stats (account/profile.html)
     Static placeholder only — same caveat as demoUser above. Replace with
     a real API response once accounts/balances/orders are backed by PHP.
     ---------------------------------------------------------------------- */
  const demoProfile = {
    ...demoUser,
    phone: "",
    availableBalance: 0.0,
    isVerified: true,
    stats: {
      supportPin: "2638",
      weeklySpent: 0,
      totalSpent: 0,
      totalOrder: 0,
    },
  };

  /* ----------------------------------------------------------------------
     1c. Demo redeemed codes (account/codes.html)
     Static placeholder only — same caveat as demoProfile above.
     ---------------------------------------------------------------------- */
  const demoCodes = [
    {
      serialNo: "1033",
      date: "09-05-2026, 02:19:16 PM",
      package: "Weekly Voucher",
      price: 152.0,
      status: "complete",
      statusDate: "09-05-2026, 02:20:31 PM",
      code: "BDMB-Q-S-13598086 2961-2496-6667-1192",
    },
    {
      serialNo: "452",
      date: "08-03-2026, 10:36:48 AM",
      package: "Weekly Voucher",
      price: 152.0,
      status: "complete",
      statusDate: "08-03-2026, 10:37:49 AM",
      code: "BDMB-Q-S-12061421 3334-2623-6232-4332",
    },
  ];

  /* ----------------------------------------------------------------------
     1d. Demo transactions (account/transactions.html)
     Static placeholder only — same caveat as demoCodes above. "number"
     is left blank for wallet top-ups on purpose (no phone number applies)
     and rendered as "Wallet" instead of an empty cell.
     ---------------------------------------------------------------------- */
  const demoTransactions = [
    { number: "", amount: 10, status: "pending", date: "10-05-2026, 11:02 AM" },
    { number: "", amount: 10, status: "pending", date: "09-05-2026, 09:14 AM" },
    { number: "01721244430", amount: 152, status: "completed", date: "09-05-2026, 02:19 PM" },
    { number: "01721244430", amount: 152, status: "completed", date: "08-03-2026, 10:36 AM" },
  ];

  /* ----------------------------------------------------------------------
     1. Demo data
     Replace `image` values with real product artwork when a backend /
     CMS is connected. Using placehold.co for now.
     ---------------------------------------------------------------------- */
  const freeFireProducts = [
    {
      id: "ff-topup-bd",
      title: "Free Fire TopUp (BD)",
      image: "https://placehold.co/300x300/7c1fa0/ffffff?text=ID+Code",
    },
    {
      id: "weekly-monthly-combo",
      title: "Weekly & Monthly Combo",
      image: "https://placehold.co/300x300/b45309/ffffff?text=Combo",
    },
    {
      id: "weekly-lite-bd",
      title: "Weekly Lite (BD Server)",
      image: "https://placehold.co/300x300/1d4ed8/ffffff?text=Lite",
    },
    {
      id: "new-level-up-pass",
      title: "New Level Up Pass",
      image: "https://placehold.co/300x300/9d174d/ffffff?text=Level+Up",
    },
    {
      id: "e-badge-evo-access",
      title: "E-Badge/Evo Access (BD)",
      image: "https://placehold.co/300x300/be123c/ffffff?text=Evo",
    },
  ];

  /* ----------------------------------------------------------------------
     2. Render product cards into the grid
     ---------------------------------------------------------------------- */
  function renderProductGrid() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    grid.innerHTML = freeFireProducts
      .map(
        (product) => `
        <article class="product-card relative" data-product-id="${product.id}">
          <div class="relative">
            <span class="product-card__badge">
              <img src="https://placehold.co/40x40/0b1130/e21f1f?text=%E2%9A%A1" alt="" class="w-full h-full object-cover" />
            </span>
            <img
              src="${product.image}"
              alt="${product.title}"
              class="w-full aspect-square object-cover"
              loading="lazy"
            />
          </div>
          <div class="px-3 py-3">
            <h3 class="font-semibold text-sm sm:text-base text-slate-800">${product.title}</h3>
          </div>
        </article>`
      )
      .join("");

    // Navigate to the shared category/product page, passing the id as a
    // query param. Later, product.html will use this same id to request
    // the real record from a PHP/SQL backend instead of `categoryData`.
    grid.querySelectorAll(".product-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-product-id");
        window.location.href = `/product.html?id=${encodeURIComponent(id)}`;
      });
    });
  }

  /* ----------------------------------------------------------------------
     2b. Category / product-detail data
     Keyed by the same product id used on the home page grid, so
     product.html?id=xxx can look itself up here. When a PHP backend is
     ready, replace this whole object with a single `fetch` call, e.g.

       const res  = await fetch(`api/category.php?id=${id}`);
       const data = await res.json();

     ...and keep every render/selection function below completely as-is —
     they only depend on the *shape* of this object, not where it came from.
     ---------------------------------------------------------------------- */
  const categoryData = {
    "ff-topup-bd": {
      title: "Free Fire TopUp (BD)",
      breadcrumb: "Game / Top up",
      image: "https://placehold.co/80x80/7c1fa0/ffffff?text=ID+Code",
      packages: [
        { id: "monthly", label: "Monthly", price: 790 },
        { id: "weekly", label: "Weekly", price: 158 },
        { id: "d50", label: "50 Diamond", price: 35 },
        { id: "d25", label: "25 Diamond", price: 20 },
        { id: "d115", label: "115 Diamond", price: 79 },
        { id: "d240", label: "240 Diamond", price: 158 },
        { id: "d355", label: "355 Diamond", price: 237 },
        { id: "d480", label: "480 Diamond", price: 316 },
        { id: "d505", label: "505 Diamond", price: 336 },
        { id: "d610", label: "610 Diamond", price: 400 },
        { id: "d850", label: "850 Diamond", price: 558 },
        { id: "d1090", label: "1090 Diamond", price: 716 },
        { id: "d1240", label: "1240 Diamond", price: 800 },
        { id: "d1595", label: "1595 Diamond", price: 1037 },
        { id: "d2530", label: "2530 Diamond", price: 1600 },
        { id: "d2090", label: "2090 Diamond", price: 1358 },
        { id: "d3010", label: "3010 Diamond", price: 1916 },
        { id: "d3770", label: "3770 Diamond", price: 2400 },
        { id: "d4010", label: "4010 Diamond", price: 2558 },
        { id: "d5060", label: "5060 Diamond", price: 3200 },
        { id: "d7590", label: "7590 Diamond", price: 4800 },
        { id: "d10120", label: "10120 Diamond", price: 6400 },
      ],
      rules: [
        "শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে",
        "Player ID ভুল দিয়ে Diamond না পেলে aliftopup কর্তৃপক্ষ দায়ী নয়",
        "Order কমপ্লিট হওয়ার পরেও আইডিতে ডাইমন্ড না গেলে চেক করার জন্য ID Pass দিতে হবে",
        "অর্ডার Cancel হলে কি কারণে তা Cancel হয়েছে তা অর্ডার হিস্টোরিতে দেওয়া থাকে, অনুগ্রহ পূর্বক দেখে পুনরায় সঠিক তথ্য দিয়ে অর্ডার করবেন।",
      ],
    },
    "weekly-monthly-combo": {
      title: "Weekly & Monthly Combo",
      breadcrumb: "Game / Top up",
      image: "https://placehold.co/80x80/b45309/ffffff?text=Combo",
      packages: [
        { id: "weekly-combo", label: "Weekly Membership", price: 158 },
        { id: "monthly-combo", label: "Monthly Membership", price: 790 },
      ],
      rules: [
        "শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে",
        "Player ID ভুল দিয়ে Membership না পেলে aliftopup কর্তৃপক্ষ দায়ী নয়",
      ],
    },
    "weekly-lite-bd": {
      title: "Weekly Lite (BD Server)",
      breadcrumb: "Game / Top up",
      image: "https://placehold.co/80x80/1d4ed8/ffffff?text=Lite",
      packages: [{ id: "weekly-lite", label: "Weekly Lite", price: 99 }],
      rules: ["শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে"],
    },
    "new-level-up-pass": {
      title: "New Level Up Pass",
      breadcrumb: "Game / Top up",
      image: "https://placehold.co/80x80/9d174d/ffffff?text=Level+Up",
      packages: [{ id: "level-up-pass", label: "Level Up Pass", price: 190 }],
      rules: ["শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে"],
    },
    "e-badge-evo-access": {
      title: "E-Badge/Evo Access (BD)",
      breadcrumb: "Game / Top up",
      image: "https://placehold.co/80x80/be123c/ffffff?text=Evo",
      packages: [{ id: "evo-access", label: "Evo Access", price: 129 }],
      rules: ["শুধুমাত্র Bangladesh সার্ভারে ID Code দিয়ে টপ আপ হবে"],
    },
  };

  const paymentOptions = [
    {
      id: "wallet-pay",
      label: "Wallet Pay",
      image: "https://placehold.co/300x160/0b1130/22d3ee?text=Wallet+Pay",
    },
    {
      id: "instant-pay",
      label: "Instant Pay",
      image: "https://placehold.co/300x160/1d4ed8/ffffff?text=Instant+Pay",
    },
  ];

  /*----------------------------------------------------------------------
    Orders Demo Data
  -----------------------------------------------------------------------*/ 
  const demoOrders = [
  {
    id: "328033",
    date: "May 15, 2026, 03:51 PM",
    status: "completed",
    package: "25 Diamond",
    price: 20,
    playerId: "1953182195",
    transactionId: "TXN-20260515-001",
  },
  {
    id: "328032",
    date: "May 14, 2026, 10:30 AM",
    status: "completed",
    package: "50 Diamond",
    price: 35,
    playerId: "1953182195",
    transactionId: "TXN-20260514-001",
  },
  {
    id: "328031",
    date: "May 13, 2026, 06:15 PM",
    status: "pending",
    package: "Weekly Voucher",
    price: 152,
    playerId: "1953182195",
    transactionId: "TXN-20260513-001",
  },
  {
    id: "328030",
    date: "May 12, 2026, 02:45 PM",
    status: "completed",
    package: "115 Diamond",
    price: 79,
    playerId: "1953182195",
    transactionId: "TXN-20260512-001",
  },
  {
    id: "328029",
    date: "May 11, 2026, 09:20 AM",
    status: "failed",
    package: "240 Diamond",
    price: 158,
    playerId: "1953182195",
    transactionId: "TXN-20260511-001",
  },
  {
    id: "328028",
    date: "May 10, 2026, 11:05 PM",
    status: "completed",
    package: "E-Badge Access",
    price: 129,
    playerId: "1953182195",
    transactionId: "TXN-20260510-001",
  },
];

/* Demo FAQ data (contact.html) */
const demoFAQs = [
  {
    question: "How do I add money to my wallet?",
    answer: "You can add money through various payment methods including bKash, Nagad, and bank transfers. Go to Add Money section and choose your preferred payment method."
  },
  {
    question: "What are your business hours?",
    answer: "We provide support from 9:00 AM to 12:00 AM (GMT+6) every day of the week. For urgent support, use our Telegram or WhatsApp channels."
  },
  {
    question: "How long does order processing take?",
    answer: "Most orders are processed within 5-10 minutes. For instant top-ups, you'll receive confirmation immediately after payment."
  },
  {
    question: "What if my diamonds don't arrive?",
    answer: "If your order is delayed, contact our support team immediately. Have your Order ID and Player ID ready. We'll resolve it quickly."
  },
  {
    question: "Can I cancel or refund my order?",
    answer: "Refunds depend on order status. If your order hasn't been processed yet, you can request a refund. Contact support with your Order ID."
  },
  {
    question: "Is my payment information secure?",
    answer: "Yes, all payments are encrypted and processed securely. We never store your payment details. Your security is our priority."
  },
  {
    question: "Do you support international payments?",
    answer: "Currently, we support Bangladeshi payment methods (bKash, Nagad, bank transfers). International support coming soon."
  },
  {
    question: "What if I face a technical issue?",
    answer: "Contact our technical support team via Telegram or WhatsApp. Provide details about the issue and we'll resolve it within 24 hours."
  }
];

  /* ----------------------------------------------------------------------
     3. Notice banner dismissal
     ---------------------------------------------------------------------- */
  function initNoticeBanner() {
    const banner = document.getElementById("noticeBanner");
    const closeBtn = document.getElementById("closeNotice");
    if (!banner || !closeBtn) return;

    closeBtn.addEventListener("click", () => {
      banner.style.display = "none";
    });
  }

  /* ----------------------------------------------------------------------
     4. Mobile navigation toggle
     ---------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      menu.classList.toggle("hidden");
    });
  }

  /* ----------------------------------------------------------------------
     5. Hero slider pagination dots
     Single slide today, but built to scale to N slides without rework.
     ---------------------------------------------------------------------- */
  function initHeroSlider() {
    const dotsContainer = document.getElementById("sliderDots");
    if (!dotsContainer) return;

    const slideCount = 1; // bump this up as more slides are added
    dotsContainer.innerHTML = Array.from({ length: slideCount })
      .map((_, i) => `<span class="slider-dot ${i === 0 ? "active" : ""}" data-index="${i}"></span>`)
      .join("");
  }

  /* ----------------------------------------------------------------------
     6. Wallet balance + quick-help button (demo affordances only)
     ---------------------------------------------------------------------- */
  function initHeaderActions() {
    const walletBtn = document.getElementById("walletBtn");
    const quickHelpBtn = document.getElementById("quickHelpBtn");

    walletBtn?.addEventListener("click", () => {
      console.info("[demo] Navigate to wallet / add-money page");
    });

    quickHelpBtn?.addEventListener("click", () => {
      console.info("[demo] Open support chat widget");
    });
  }

  /* ----------------------------------------------------------------------
     6b. Account slide-in panel (triggered by the header avatar)
     Purely presentational — opens/closes the drawer and fills in the
     placeholder user summary. No auth/session logic. Wire `logoutBtn`
     and each `.account-nav-item` href up to real destinations once a
     backend/login system exists.
     ---------------------------------------------------------------------- */
  function initAccountPanel() {
    const accountBtn = document.getElementById("accountBtn");
    const backdrop = document.getElementById("accountBackdrop");
    const panel = document.getElementById("accountPanel");
    if (!accountBtn || !backdrop || !panel) return; // partial not loaded yet — skip

    // Fill in the placeholder signed-in user summary
    const nameEl = document.getElementById("accountPanelName");
    const emailEl = document.getElementById("accountPanelEmail");
    const avatarEl = document.getElementById("accountPanelAvatar");
    if (nameEl) nameEl.textContent = demoUser.name;
    if (emailEl) emailEl.textContent = demoUser.email;
    if (avatarEl) avatarEl.src = demoUser.avatar;

    function openPanel() {
      backdrop.classList.remove("hidden");
      // allow the "hidden" removal to paint first, then transition in
      requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
        panel.classList.add("is-open");
      });
      backdrop.setAttribute("aria-hidden", "false");
      panel.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden"; // lock background scroll
    }

    function closePanel() {
      backdrop.classList.remove("is-open");
      panel.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      panel.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      // wait for the slide-out transition before fully hiding the backdrop
      setTimeout(() => backdrop.classList.add("hidden"), 300);
    }

    accountBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      panel.classList.contains("is-open") ? closePanel() : openPanel();
    });

    backdrop.addEventListener("click", closePanel);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closePanel();
    });

    document.getElementById("logoutBtn")?.addEventListener("click", () => {
      console.info("[demo] Logout clicked — no session to clear yet");
      closePanel();
    });

    document.getElementById("supportBtn")?.addEventListener("click", () => {
      console.info("[demo] Support clicked");
    });
  }

  /* ----------------------------------------------------------------------
     7. Category / product-detail page (product.html)
     Everything below is guarded on `#rechargeGrid` existing, so this same
     script.js file can be safely included on both index.html and
     product.html without throwing errors on the missing elements.
     ---------------------------------------------------------------------- */
  function formatTaka(amount) {
    return `৳ ${amount.toLocaleString("en-US")}`;
  }

  function initCategoryPage() {
    const rechargeGrid = document.getElementById("rechargeGrid");
    if (!rechargeGrid) return; // not on product.html — skip entirely

    // Resolve which category to show from the URL, e.g. product.html?id=ff-topup-bd
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id") || "ff-topup-bd";
    const category = categoryData[productId] || categoryData["ff-topup-bd"];

    let selectedPackageId = null;
    let selectedPaymentId = paymentOptions[0].id;

    // --- Header strip (title / breadcrumb / thumbnail) -------------------
    document.getElementById("categoryTitle").textContent = category.title;
    document.getElementById("categoryBreadcrumb").textContent = category.breadcrumb;
    document.getElementById("categoryImage").src = category.image;
    document.title = `${category.title} | Alif Topup`;

    // --- Step 1: recharge package cards -----------------------------------
    function renderRechargeGrid() {
      rechargeGrid.innerHTML = category.packages
        .map(
          (pkg) => `
          <label class="recharge-option ${pkg.id === selectedPackageId ? "selected" : ""}" data-package-id="${pkg.id}">
            <span class="recharge-option__radio"></span>
            <span class="flex-1 text-sm font-medium text-slate-700">${pkg.label}</span>
            <span class="text-sm font-bold text-orange-500">${pkg.price} TK</span>
          </label>`
        )
        .join("");

      rechargeGrid.querySelectorAll(".recharge-option").forEach((el) => {
        el.addEventListener("click", () => {
          selectedPackageId = el.getAttribute("data-package-id");
          renderRechargeGrid();
          updateOrderSummary();
        });
      });
    }

    // --- Step 3: payment method cards --------------------------------------
    function renderPaymentOptions() {
      const container = document.getElementById("paymentOptions");
      container.innerHTML = paymentOptions
        .map(
          (option) => `
          <button type="button" class="payment-option ${option.id === selectedPaymentId ? "selected" : ""}" data-payment-id="${option.id}">
            ${option.id === selectedPaymentId ? '<span class="payment-option__check">✓</span>' : ""}
            <img src="${option.image}" alt="${option.label}" class="w-full aspect-video object-cover" />
            <span class="block text-xs font-medium text-slate-600 bg-slate-100 py-1.5">${option.label}</span>
          </button>`
        )
        .join("");

      container.querySelectorAll(".payment-option").forEach((el) => {
        el.addEventListener("click", () => {
          selectedPaymentId = el.getAttribute("data-payment-id");
          renderPaymentOptions();
        });
      });
    }

    // --- Order summary (required amount) -----------------------------------
    function updateOrderSummary() {
      const pkg = category.packages.find((p) => p.id === selectedPackageId);
      const requiredAmountEl = document.getElementById("requiredAmount");
      requiredAmountEl.textContent = pkg ? formatTaka(pkg.price) : "৳ 0";
    }

    // --- Rules & Conditions --------------------------------------------------
    function renderRules() {
      const list = document.getElementById("rulesList");
      list.innerHTML = category.rules
        .map(
          (rule) => `
          <li class="flex gap-2">
            <span class="text-brand-red mt-0.5">◎</span>
            <span>${rule}</span>
          </li>`
        )
        .join("");
    }

    // --- Buy Now (demo only — no validation, no backend call) ---------------
    function initBuyNowButton() {
      document.getElementById("buyNowBtn").addEventListener("click", () => {
        const pkg = category.packages.find((p) => p.id === selectedPackageId);
        console.info("[demo] Buy Now clicked", {
          product: category.title,
          package: pkg?.label || "none selected",
          paymentMethod: selectedPaymentId,
          playerId: document.getElementById("playerIdInput").value,
        });
      });
    }

    function initRefreshBalanceButton() {
      document.getElementById("refreshBalanceBtn").addEventListener("click", () => {
        console.info("[demo] Refresh account balance from backend");
      });
    }

    renderRechargeGrid();
    renderPaymentOptions();
    renderRules();
    initBuyNowButton();
    initRefreshBalanceButton();
  }

  /* ----------------------------------------------------------------------
     8. Login page (login.html)
     Frontend only — deliberately no validation here. required/pattern
     attributes are left off the inputs and nothing checks email format
     or password length, so this never conflicts with whatever validation
     gets added on the PHP side later. The form submit is intercepted only
     to stop the browser from doing a real (backend-less) navigation.
     ---------------------------------------------------------------------- */
  function initLoginPage() {
    const loginForm = document.getElementById("loginForm");
    if (!loginForm) return; // not on login.html — skip entirely

    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      console.info("[demo] Login submitted (no backend wired yet)", {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value,
      });
    });

    document.getElementById("googleLoginBtn")?.addEventListener("click", () => {
      console.info("[demo] Login with Google clicked — no OAuth wired yet");
    });
  }

  /* ----------------------------------------------------------------------
     9. Register page (register.html)
     Same frontend-only approach as the login page — no validation, no
     password-match check, nothing required. The submit handler only
     stops the browser's default (backend-less) navigation.
     ---------------------------------------------------------------------- */
  function initRegisterPage() {
    const registerForm = document.getElementById("registerForm");
    if (!registerForm) return; // not on register.html — skip entirely

    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      console.info("[demo] Register submitted (no backend wired yet)", {
        name: document.getElementById("registerName").value,
        phone: document.getElementById("registerPhone").value,
        email: document.getElementById("registerEmail").value,
        password: document.getElementById("registerPassword").value,
        confirmPassword: document.getElementById("registerConfirmPassword").value,
      });
    });

    document.getElementById("googleRegisterBtn")?.addEventListener("click", () => {
      console.info("[demo] Register with Google clicked — no OAuth wired yet");
    });
  }

  /* ----------------------------------------------------------------------
     10. Profile page (account/profile.html)
     Frontend only — fills the page from `demoProfile`. Swap that object
     for a real API response once accounts/balances/orders are backed by
     PHP; every element it touches is looked up by ID so the wiring here
     won't need to change.
     ---------------------------------------------------------------------- */
  function initProfilePage() {
    const statsGrid = document.getElementById("profileStatsGrid");
    if (!statsGrid) return; // not on account/profile.html — skip entirely

    // --- Avatar + greeting -------------------------------------------------
    document.getElementById("profileAvatar").src = demoProfile.avatar;
    document.getElementById("profileGreeting").textContent = `Hi, ${demoProfile.name}`;
    document.getElementById("profileBalanceInline").textContent = `${demoProfile.availableBalance} Tk`;

    // --- Stat cards ----------------------------------------------------------
    const stats = [
      { label: "Support Pin", value: demoProfile.stats.supportPin },
      { label: "Weeklly Spent", value: `${demoProfile.stats.weeklySpent} ৳` },
      { label: "Total Spent", value: demoProfile.stats.totalSpent },
      { label: "Total Order", value: demoProfile.stats.totalOrder },
    ];
    statsGrid.innerHTML = stats
      .map(
        (stat) => `
        <div class="border border-brand-red/60 rounded-xl text-center py-4 px-2">
          <p class="font-display font-bold text-brand-red text-lg">${stat.value}</p>
          <p class="text-sm font-semibold text-slate-700 mt-1">${stat.label}</p>
        </div>`
      )
      .join("");

    // --- Account information -------------------------------------------------
    document.getElementById("profileBalanceBadge").textContent = `${demoProfile.availableBalance.toFixed(2)}৳`;
    const verifiedBadge = document.getElementById("profileVerifiedBadge");
    const verifiedLabel = document.getElementById("profileVerifiedLabel");
    if (!demoProfile.isVerified) {
      verifiedBadge.classList.replace("bg-blue-500", "bg-slate-300");
      verifiedLabel.textContent = "Not Verified";
    }

    // --- User information ------------------------------------------------------
    document.getElementById("profileEmail").textContent = demoProfile.email;
    document.getElementById("profilePhone").textContent = demoProfile.phone || "—";

    // --- Refresh balance (demo only) --------------------------------------------
    document.getElementById("refreshProfileBalanceBtn")?.addEventListener("click", () => {
      console.info("[demo] Refresh profile balance from backend");
    });

    // --- Install-app promo toast (purely decorative, dismissible) --------------
    const installToast = document.getElementById("installAppToast");
    document.getElementById("dismissInstallAppBtn")?.addEventListener("click", () => {
      installToast?.remove();
    });
    document.getElementById("installAppBtn")?.addEventListener("click", () => {
      console.info("[demo] Install Now clicked — no app package wired yet");
    });
  }

  /* ----------------------------------------------------------------------
     11. My Codes page (account/codes.html)
     Frontend only — renders `demoCodes`. Swap that array for a real API
     response once the PHP backend exists; the card markup (including the
     Copy Code button) will keep working unchanged since it just copies
     whatever text ends up in the `.code-value` element.
     ---------------------------------------------------------------------- */
  function initCodesPage() {
    const codesList = document.getElementById("codesList");
    if (!codesList) return; // not on account/codes.html — skip entirely

    codesList.innerHTML = demoCodes
      .map(
        (entry, index) => `
        <article class="grid sm:grid-cols-2 gap-x-8 gap-y-3 px-5 py-5">
          <div class="space-y-2 text-sm">
            <p><span class="font-semibold text-slate-900">Serial NO:</span> ${entry.serialNo}</p>
            <p><span class="font-semibold text-slate-900">Date:</span> ${entry.date}</p>
            <p><span class="font-semibold text-slate-900">Package:</span> ${entry.package}</p>
          </div>

          <div class="space-y-2 text-sm">
            <p><span class="font-semibold text-slate-900">Price:</span> ৳ ${entry.price.toFixed(2)}</p>
            <p>
              <span class="font-semibold text-slate-900">Status:</span>
              <span class="text-emerald-600 font-semibold">${entry.status}</span>
              ( ${entry.statusDate} )
            </p>
            <div>
              <p class="font-semibold text-slate-900 mb-1.5">Your Code:</p>
              <p class="code-value bg-violet-50 text-slate-800 text-sm font-mono rounded-lg px-3 py-2 break-all">${entry.code}</p>
            </div>
            <button type="button" class="copy-code-btn flex items-center gap-1.5 border border-slate-300 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors" data-code-index="${index}">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="12" height="12" rx="2" /><path stroke-linecap="round" d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
              </svg>
              Copy Code
            </button>
          </div>
        </article>`
      )
      .join("");

    // --- Copy Code (clipboard only — no backend redemption logic) --------------
    codesList.querySelectorAll(".copy-code-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const index = Number(btn.getAttribute("data-code-index"));
        const codeText = demoCodes[index]?.code ?? "";
        const originalLabel = btn.innerHTML;

        try {
          await navigator.clipboard.writeText(codeText);
          btn.textContent = "Copied!";
        } catch (error) {
          console.error("[codes] Clipboard copy failed:", error);
          btn.textContent = "Copy failed";
        }

        setTimeout(() => {
          btn.innerHTML = originalLabel;
        }, 1500);
      });
    });

    // --- Redeem Code (demo only) ------------------------------------------------
    document.getElementById("redeemCodeBtn")?.addEventListener("click", () => {
      console.info("[demo] Redeem Code clicked — no backend wired yet");
    });
  }

  /* ----------------------------------------------------------------------
     12. My Transaction page (account/transactions.html)
     Frontend only — renders `demoTransactions` and calculates the total
     from that same array (rather than hardcoding it), so the two never
     drift out of sync. Swap the array for a real API response once the
     PHP backend exists.
     ---------------------------------------------------------------------- */
  function initTransactionsPage() {
    const rowsContainer = document.getElementById("transactionRows");
    if (!rowsContainer) return; // not on account/transactions.html — skip entirely

    const statusStyles = {
      completed: "bg-emerald-50 text-emerald-600",
      pending: "bg-amber-50 text-amber-600",
      failed: "bg-red-50 text-brand-red",
    };

    if (demoTransactions.length === 0) {
      document.getElementById("noTransactionsMessage")?.classList.remove("hidden");
      document.querySelector("main table")?.classList.add("hidden");
      return;
    }

    rowsContainer.innerHTML = demoTransactions
      .map((tx) => {
        const badgeClass = statusStyles[tx.status] ?? "bg-slate-100 text-slate-500";
        return `
        <tr class="hover:bg-slate-50/60 transition-colors">
          <td class="px-5 py-3 font-medium ${tx.number ? "text-brand-red" : "text-slate-400 italic"}">
            ${tx.number || "Wallet Add Money"}
          </td>
          <td class="px-5 py-3 text-right text-slate-800">৳ ${tx.amount}</td>
          <td class="px-5 py-3 text-slate-500">${tx.date}</td>
          <td class="px-5 py-3 text-right">
            <span class="inline-block px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${badgeClass}">
              ${tx.status}
            </span>
          </td>
        </tr>`;
      })
      .join("");

    const total = demoTransactions.reduce((sum, tx) => sum + tx.amount, 0);
    document.getElementById("transactionTotal").textContent = `৳ ${total}`;
  }

  /* ----------------------------------------------------------------------
     13. Add Money page (account/addmoney.html)
     Frontend only — deliberately no validation on the amount input (no
     min/required/pattern), same reasoning as the login/register forms.
     The submit handler only stops the browser's default (backend-less/
     payment-gateway-less) navigation. The how-to video is a static
     thumbnail that swaps itself for a real embedded player on click once
     a real video ID is set on the button's data-video-id attribute.
     ---------------------------------------------------------------------- */
  function initAddMoneyPage() {
    const addMoneyForm = document.getElementById("addMoneyForm");
    if (!addMoneyForm) return; // not on account/addmoney.html — skip entirely

    addMoneyForm.addEventListener("submit", (event) => {
      event.preventDefault();
      console.info("[demo] Add Money submitted (no payment gateway wired yet)", {
        amount: document.getElementById("addMoneyAmount").value,
      });
    });

    document.getElementById("howToVideoThumb")?.addEventListener("click", function () {
      const videoId = this.getAttribute("data-video-id");
      if (!videoId) {
        console.info("[demo] Play clicked — no real video ID set yet on data-video-id");
        return;
      }
      this.outerHTML = `
        <div class="w-full aspect-video rounded-lg overflow-hidden">
          <iframe
            class="w-full h-full"
            src="https://www.youtube.com/embed/${videoId}?autoplay=1"
            title="How to add money"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>`;
    });
  }


  /* -----------------------------------------------------------------------
   2. Orders Page (account/orders.html)
   Frontend only — renders `demoOrders` and allows filtering by search
   and status. Swap the array for a real API response once the PHP backend
   exists.
   ----------------------------------------------------------------------- */
function initOrdersPage() {
  const ordersList = document.getElementById("ordersList");
  if (!ordersList) return;

  let filteredOrders = demoOrders;

  const statusStyles = {
    completed: "bg-emerald-50 text-emerald-600",
    pending: "bg-amber-50 text-amber-600",
    failed: "bg-red-50 text-brand-red",
  };

  function renderOrders(orders) {
    const countEl = document.getElementById("orderCount");
    countEl.textContent = `${orders.length} of ${demoOrders.length} orders`;

    if (orders.length === 0) {
      document.getElementById("noOrdersMessage")?.classList.remove("hidden");
      ordersList.classList.add("hidden");
      return;
    }

    ordersList.classList.remove("hidden");
    document.getElementById("noOrdersMessage")?.classList.add("hidden");

    ordersList.innerHTML = orders
      .map(
        (order) => `
        <article class="p-5 hover:bg-slate-50/50 transition-colors">
          <div class="grid sm:grid-cols-2 gap-6">
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <p class="text-sm text-slate-500">Order ID</p>
                  <p class="font-display font-bold text-brand-red text-lg">#${order.id}</p>
                </div>
                <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase ${statusStyles[order.status] || "bg-slate-100 text-slate-500"}">
                  ${order.status}
                </span>
              </div>

              <div class="flex items-center gap-2 text-sm text-slate-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" /><path stroke-linecap="round" d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                ${order.date}
              </div>

              <div class="space-y-2 pt-1">
                <div>
                  <p class="text-xs text-slate-500 uppercase font-semibold">Package</p>
                  <p class="font-semibold text-slate-800">${order.package}</p>
                </div>
                <div>
                  <p class="text-xs text-slate-500 uppercase font-semibold">Price</p>
                  <p class="font-display font-bold text-brand-red text-lg">৳${order.price}</p>
                </div>
              </div>
            </div>

            <div class="space-y-2 sm:border-l sm:border-slate-100 sm:pl-6">
              <div>
                <p class="text-xs text-slate-500 uppercase font-semibold">Player ID</p>
                <p class="font-mono text-sm text-slate-700 bg-slate-100 rounded px-2.5 py-1.5">${order.playerId}</p>
              </div>
              <div>
                <p class="text-xs text-slate-500 uppercase font-semibold">Transaction ID</p>
                <p class="font-mono text-sm text-slate-700 bg-slate-100 rounded px-2.5 py-1.5">${order.transactionId}</p>
              </div>

              <div class="flex gap-2 pt-2">
                <button type="button" class="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors view-details-btn" data-order-id="${order.id}">
                  View Details
                </button>
                <button type="button" class="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors download-receipt-btn" data-order-id="${order.id}">
                  Receipt
                </button>
              </div>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    document.querySelectorAll(".view-details-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const orderId = btn.getAttribute("data-order-id");
        openOrderDetails(orderId);
      });
    });

    document.querySelectorAll(".download-receipt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const orderId = btn.getAttribute("data-order-id");
        downloadReceipt(orderId);
      });
    });
  }

  function openOrderDetails(orderId) {
    const order = demoOrders.find((o) => o.id === orderId);
    if (!order) return;

    const modal = document.getElementById("orderDetailModal");
    const content = document.getElementById("orderDetailContent");

    const statusBadgeClass = {
      completed: "bg-emerald-50 text-emerald-600",
      pending: "bg-amber-50 text-amber-600",
      failed: "bg-red-50 text-brand-red",
    };

    const statusClass = statusBadgeClass[order.status] || "bg-slate-100 text-slate-500";

    content.innerHTML = `
      <div class="space-y-4">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-xs text-slate-500 uppercase font-semibold">Order ID</p>
            <p class="font-display font-bold text-brand-red text-lg">#${order.id}</p>
          </div>
          <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase ${statusClass}">
            ${order.status}
          </span>
        </div>

        <div class="border-t border-slate-100 pt-4">
          <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Date</p>
          <p class="text-sm text-slate-700">${order.date}</p>
        </div>

        <div class="border-t border-slate-100 pt-4">
          <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Package</p>
          <p class="text-sm font-semibold text-slate-800">${order.package}</p>
        </div>

        <div class="border-t border-slate-100 pt-4">
          <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Price</p>
          <p class="font-display font-bold text-brand-red text-lg">৳${order.price}</p>
        </div>

        <div class="border-t border-slate-100 pt-4">
          <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Player ID</p>
          <p class="font-mono text-sm text-slate-700 bg-slate-100 rounded px-2.5 py-1.5">${order.playerId}</p>
        </div>

        <div class="border-t border-slate-100 pt-4">
          <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Transaction ID</p>
          <p class="font-mono text-sm text-slate-700 bg-slate-100 rounded px-2.5 py-1.5">${order.transactionId}</p>
        </div>

        <div class="border-t border-slate-100 pt-4">
          <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Payment Method</p>
          <p class="text-sm text-slate-700 bg-slate-100 rounded px-2.5 py-1.5">Wallet Pay</p>
        </div>

        <div class="border-t border-slate-100 pt-4">
          <p class="text-xs text-slate-500 uppercase font-semibold mb-2">Status Details</p>
          <p class="text-sm text-slate-700 bg-slate-100 rounded px-2.5 py-1.5">${order.status === "completed" ? "Delivered successfully" : order.status === "pending" ? "Processing your order" : "Payment failed, please retry"}</p>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
  }

 function downloadReceipt(orderId) {
  const order = demoOrders.find((o) => o.id === orderId);
  if (!order) return;

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 20;
  const lineHeight = 7;
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;

  // Title_
  doc.setFontSize(16);
  doc.setFont(undefined, "bold");
  doc.text("ALIF TOPUP - ORDER RECEIPT", margin, yPosition);
  yPosition += lineHeight * 2;

  // Divider_
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += lineHeight;

  // Order Header_
  doc.setFontSize(10);
  doc.setFont(undefined, "bold");
  doc.text(`Order ID: #${order.id}`, margin, yPosition);
  yPosition += lineHeight;

  doc.setFont(undefined, "normal");
  doc.setFontSize(9);
  doc.text(`Date: ${order.date}`, margin, yPosition);
  yPosition += lineHeight;

  doc.text(`Status: ${order.status.toUpperCase()}`, margin, yPosition);
  yPosition += lineHeight * 2;

  // Product Details Section_
  doc.setFontSize(10);
  doc.setFont(undefined, "bold");
  doc.text("PRODUCT DETAILS", margin, yPosition);
  yPosition += lineHeight;

  doc.setDrawColor(200, 200, 200);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += lineHeight;

  doc.setFont(undefined, "normal");
  doc.setFontSize(9);
  doc.text(`Package: ${order.package}`, margin, yPosition);
  yPosition += lineHeight;

  doc.setFont(undefined, "bold");
  doc.text(`Price: ৳${order.price}`, margin, yPosition);
  yPosition += lineHeight * 2;

  // Account Details Section_
  doc.setFontSize(10);
  doc.setFont(undefined, "bold");
  doc.text("ACCOUNT DETAILS", margin, yPosition);
  yPosition += lineHeight;

  doc.setDrawColor(200, 200, 200);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += lineHeight;

  doc.setFont(undefined, "normal");
  doc.setFontSize(9);
  doc.text(`Player ID: ${order.playerId}`, margin, yPosition);
  yPosition += lineHeight;

  doc.text(`Transaction ID: ${order.transactionId}`, margin, yPosition);
  yPosition += lineHeight;

  doc.text("Payment Method: Wallet Pay", margin, yPosition);
  yPosition += lineHeight * 2;

  // Status Details_
  const statusMessage = order.status === "completed" ? "Delivered successfully" : order.status === "pending" ? "Processing your order" : "Payment failed, please retry";

  doc.setFont(undefined, "bold");
  doc.text("Status Details:", margin, yPosition);
  yPosition += lineHeight;

  doc.setFont(undefined, "normal");
  doc.setFontSize(8);
  const wrappedText = doc.splitTextToSize(statusMessage, contentWidth - 5);
  doc.text(wrappedText, margin, yPosition);
  yPosition += lineHeight * 2;

  // Support Section_
  doc.setFontSize(10);
  doc.setFont(undefined, "bold");
  doc.text("SUPPORT", margin, yPosition);
  yPosition += lineHeight;

  doc.setDrawColor(200, 200, 200);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += lineHeight;

  doc.setFont(undefined, "normal");
  doc.setFontSize(8);
  doc.text("For any issues, contact us:", margin, yPosition);
  yPosition += lineHeight;

  doc.text("Telegram: @aliftopup", margin, yPosition);
  yPosition += lineHeight;

  doc.text("WhatsApp: +880XXXXXXXXXX", margin, yPosition);
  yPosition += lineHeight;

  doc.text("Email: support@aliftopup.com", margin, yPosition);
  yPosition += lineHeight * 2;

  // Footer_
  doc.setFontSize(8);
  doc.setFont(undefined, "italic");
  doc.text("Thank you for your purchase!", margin, yPosition);

  // Download_
  doc.save(`Receipt-${order.id}.pdf`);
}

  document.getElementById("closeOrderModal")?.addEventListener("click", () => {
    document.getElementById("orderDetailModal")?.classList.add("hidden");
  });

  document.getElementById("orderDetailModal")?.addEventListener("click", (e) => {
    if (e.target.id === "orderDetailModal") {
      document.getElementById("orderDetailModal")?.classList.add("hidden");
    }
  });

  document.getElementById("searchOrders")?.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const status = document.getElementById("filterStatus")?.value;

    filteredOrders = demoOrders.filter((order) => {
      const matchesSearch =
        order.id.includes(query) ||
        order.package.toLowerCase().includes(query) ||
        order.playerId.includes(query) ||
        order.transactionId.includes(query);

      const matchesStatus = !status || order.status === status;

      return matchesSearch && matchesStatus;
    });

    renderOrders(filteredOrders);
  });

  document.getElementById("filterStatus")?.addEventListener("change", (e) => {
    const status = e.target.value;
    const query = document.getElementById("searchOrders")?.value.toLowerCase() || "";

    filteredOrders = demoOrders.filter((order) => {
      const matchesSearch =
        order.id.includes(query) ||
        order.package.toLowerCase().includes(query) ||
        order.playerId.includes(query) ||
        order.transactionId.includes(query);

      const matchesStatus = !status || order.status === status;

      return matchesSearch && matchesStatus;
    });

    renderOrders(filteredOrders);
  });

  renderOrders(filteredOrders);
}

/**
 * Initializes the contact page functionality
 */
function initContactPage() {
  const faqContainer = document.getElementById("faqContainer");
  if (!faqContainer) return;

  faqContainer.innerHTML = demoFAQs
    .map(
      (faq, index) => `
      <div class="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button type="button" class="w-full px-6 py-4 text-left hover:bg-slate-50 transition-colors faq-toggle" data-index="${index}">
          <div class="flex items-center justify-between gap-4">
            <p class="font-semibold text-slate-900">${faq.question}</p>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-slate-400 shrink-0 transform transition-transform faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </button>
        <div class="hidden overflow-hidden faq-content">
          <div class="px-6 py-4 border-t border-slate-100 text-sm text-slate-600">
            ${faq.answer}
          </div>
        </div>
      </div>
    `
    )
    .join("");

  // FAQ toggle click handlers_
  document.querySelectorAll(".faq-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const content = btn.parentElement.querySelector(".faq-content");
      const icon = btn.querySelector(".faq-icon");
      const isOpen = !content.classList.contains("hidden");

      // Close all other FAQs_
      document.querySelectorAll(".faq-content").forEach((c) => c.classList.add("hidden"));
      document.querySelectorAll(".faq-icon").forEach((i) => i.classList.remove("rotate-180"));

      // Toggle current FAQ_
      if (!isOpen) {
        content.classList.remove("hidden");
        icon.classList.add("rotate-180");
      }
    });
});

// Contact form submission_
document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  console.info("[demo] Contact form submitted", {
    name: document.getElementById("contactName").value,
    email: document.getElementById("contactEmail").value,
    phone: document.getElementById("contactPhone").value,
    subject: document.getElementById("contactSubject").value,
    message: document.getElementById("contactMessage").value,
  });
  alert("Thanks! We'll get back to you soon.");
  e.target.reset();
});
}

  /* ----------------------------------------------------------------------
     Bootstrapping
     ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", async () => {
    // Header/footer must be in the DOM before we wire up buttons that live
    // inside them (menu toggle, wallet button, quick-help button, etc.)
    await loadPartials();

    renderProductGrid();
    initNoticeBanner();
    initMobileMenu();
    initHeroSlider();
    initHeaderActions();
    initAccountPanel();
    initCategoryPage();
    initLoginPage();
    initRegisterPage();
    initProfilePage();
    initCodesPage();
    initTransactionsPage();
    initAddMoneyPage();
    initOrdersPage();
    initContactPage();
  });
})();