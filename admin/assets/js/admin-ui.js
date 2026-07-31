/* =========================================================================
   Alif Topup — Admin Panel shared UI behavior
   Pure layout/interaction logic (sidebar toggle, dropdowns). Deliberately
   holds NO demo data — each page keeps its own demoXxx arrays inline so
   they're easy to find and swap for real API calls later.

   IMPORTANT: this single file is loaded by every admin page (dashboard,
   orders, products, ...). Each page-specific block below MUST guard itself
   with an early return if its page's key element isn't present — otherwise
   a missing element on one page throws, and since these are plain
   top-level scripts, an uncaught throw aborts every block that comes
   AFTER it in this file (not just the one that failed).
   ========================================================================= */

(() => {
  "use strict";

  function initSidebar() {
    const sidebar = document.getElementById("adminSidebar");
    const backdrop = document.getElementById("adminSidebarBackdrop");
    const openBtn = document.getElementById("sidebarOpenBtn");
    const closeBtn = document.getElementById("sidebarCloseBtn");
    if (!sidebar || !backdrop || !openBtn) return;

    function openSidebar() {
      sidebar.classList.add("is-open");
      backdrop.classList.add("is-open");
    }

    function closeSidebar() {
      sidebar.classList.remove("is-open");
      backdrop.classList.remove("is-open");
    }

    openBtn.addEventListener("click", openSidebar);
    closeBtn?.addEventListener("click", closeSidebar);
    backdrop.addEventListener("click", closeSidebar);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSidebar();
    });
  }

  function initAdminDropdown() {
    const trigger = document.getElementById("adminMenuTrigger");
    const menu = document.getElementById("adminMenuDropdown");
    if (!trigger || !menu) return;

    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      menu.classList.toggle("hidden");
    });

    document.addEventListener("click", (event) => {
      if (!menu.contains(event.target)) menu.classList.add("hidden");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSidebar();
    initAdminDropdown();
  });
})();

/* =========================================================================
   Dashboard page — demo data + rendering
   Guarded: only runs if #statCardsGrid exists (dashboard.html only).
   ========================================================================= */
(() => {
  "use strict";

  // Page guard — bail out immediately on any page that isn't the dashboard.
  if (!document.getElementById("statCardsGrid")) return;

  const demoStats = [
    {
      label: "Total Orders",
      value: "1,284",
      delta: "+8.2% this week",
      deltaPositive: true,
      accent: "#e21f1f",
      icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M6 3h12v18l-6-4-6 4V3Z"/><path stroke-linecap="round" d="M9 8h6M9 12h6"/>`,
    },
    {
      label: "Total Revenue",
      value: "৳ 3,42,650",
      delta: "+12.4% this week",
      deltaPositive: true,
      accent: "#0b1130",
      icon: `<circle cx="12" cy="12" r="9"/><path stroke-linecap="round" d="M9.5 9a2.5 2.5 0 0 1 2.5-1.5c1.4 0 2.5.9 2.5 2s-1.1 1.8-2.5 2-2.5.9-2.5 2 1.1 2 2.5 2a2.5 2.5 0 0 0 2.5-1.5M12 6.5v11"/>`,
    },
    {
      label: "Total Users",
      value: "926",
      delta: "+3.1% this week",
      deltaPositive: true,
      accent: "#22d3ee",
      icon: `<circle cx="9" cy="8" r="3.5"/><path stroke-linecap="round" d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><path stroke-linecap="round" d="M16.5 4.7a3.5 3.5 0 0 1 0 6.6M20 20c0-3.1-2.1-5.7-5-6.3"/>`,
    },
    {
      label: "Pending Orders",
      value: "37",
      delta: "Needs review",
      deltaPositive: false,
      accent: "#f59e0b",
      icon: `<circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 7v5l3.5 2"/>`,
    },
  ];

  const demoChartData = [
    { label: "Mon", orders: 142 },
    { label: "Tue", orders: 168 },
    { label: "Wed", orders: 121 },
    { label: "Thu", orders: 195 },
    { label: "Fri", orders: 234 },
    { label: "Sat", orders: 288 },
    { label: "Sun", orders: 210 },
  ];

  const demoStatusBreakdown = [
    { label: "Completed", value: 1091, color: "#059669" },
    { label: "Pending", value: 37, color: "#d97706" },
    { label: "Failed", value: 24, color: "#e21f1f" },
  ];

  const demoRecentOrders = [
    { id: "328041", customer: "Rafiul Islam", package: "240 Diamond", amount: 158, status: "completed", date: "10-05-2026, 09:41 AM" },
    { id: "328040", customer: "Sumaiya Akter", package: "Weekly Voucher", amount: 152, status: "pending", date: "10-05-2026, 09:22 AM" },
    { id: "328039", customer: "Tanvir Ahmed", package: "50 Diamond", amount: 35, status: "completed", date: "10-05-2026, 08:57 AM" },
    { id: "328038", customer: "Nusrat Jahan", package: "Monthly Membership", amount: 790, status: "completed", date: "10-05-2026, 08:30 AM" },
    { id: "328037", customer: "Kamrul Hasan", package: "115 Diamond", amount: 79, status: "failed", date: "09-05-2026, 11:52 PM" },
    { id: "328036", customer: "Farhana Yasmin", package: "Level Up Pass", amount: 190, status: "completed", date: "09-05-2026, 10:14 PM" },
    { id: "328035", customer: "Shakil Mahmud", package: "1090 Diamond", amount: 716, status: "pending", date: "09-05-2026, 09:03 PM" },
    { id: "328034", customer: "Ismat Ara", package: "Evo Access", amount: 129, status: "completed", date: "09-05-2026, 07:48 PM" },
  ];

  const statusStyles = {
    completed: "bg-emerald-50 text-emerald-600",
    pending: "bg-amber-50 text-amber-600",
    failed: "bg-red-50 text-brand-red",
  };

  function renderStatCards() {
    const grid = document.getElementById("statCardsGrid");
    grid.innerHTML = demoStats
      .map(
        (stat) => `
        <div class="stat-card" style="--stat-accent: ${stat.accent}">
          <div class="flex items-start justify-between mb-3">
            <span class="stat-card__icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${stat.icon}</svg>
            </span>
          </div>
          <p class="font-display font-bold text-xl sm:text-2xl text-slate-900">${stat.value}</p>
          <p class="text-xs sm:text-sm text-slate-500 mt-0.5">${stat.label}</p>
          <p class="text-[11px] font-semibold mt-2 ${stat.deltaPositive ? "text-emerald-600" : "text-amber-600"}">${stat.delta}</p>
        </div>`
      )
      .join("");
  }

  function renderOrdersChart() {
    const container = document.getElementById("ordersChart");
    const width = 560;
    const height = 200;
    const paddingLeft = 30;
    const paddingBottom = 24;
    const chartHeight = height - paddingBottom;
    const maxValue = Math.max(...demoChartData.map((d) => d.orders));
    const barWidth = (width - paddingLeft) / demoChartData.length;

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((fraction) => {
        const y = chartHeight - fraction * (chartHeight - 10);
        return `<line class="chart-grid-line" x1="${paddingLeft}" y1="${y}" x2="${width}" y2="${y}" />`;
      })
      .join("");

    const peakValue = maxValue;

    const bars = demoChartData
      .map((d, i) => {
        const barHeight = (d.orders / maxValue) * (chartHeight - 20);
        const x = paddingLeft + i * barWidth + barWidth * 0.22;
        const y = chartHeight - barHeight;
        const w = barWidth * 0.56;
        return `
          <rect class="chart-bar" x="${x}" y="${y}" width="${w}" height="${barHeight}" rx="4" fill="#e21f1f" fill-opacity="${d.orders === peakValue ? 1 : 0.55}">
            <title>${d.label}: ${d.orders} orders</title>
          </rect>
          <text x="${x + w / 2}" y="${height - 4}" text-anchor="middle" font-size="10" fill="#94a3b8" font-family="Hind Siliguri, sans-serif">${d.label}</text>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" class="w-full h-auto" role="img" aria-label="Orders per day, last 7 days">
        ${gridLines}
        ${bars}
      </svg>`;
  }

  function renderStatusBreakdown() {
    const container = document.getElementById("statusBreakdown");
    const total = demoStatusBreakdown.reduce((sum, s) => sum + s.value, 0);

    container.innerHTML = demoStatusBreakdown
      .map((s) => {
        const pct = Math.round((s.value / total) * 100);
        return `
          <div>
            <div class="flex items-center justify-between text-sm mb-1.5">
              <span class="font-semibold text-slate-700">${s.label}</span>
              <span class="text-slate-500">${s.value} <span class="text-slate-400">(${pct}%)</span></span>
            </div>
            <div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full rounded-full" style="width:${pct}%; background-color:${s.color}"></div>
            </div>
          </div>`;
      })
      .join("");
  }

  function renderRecentOrders() {
    const tbody = document.getElementById("recentOrdersBody");
    tbody.innerHTML = demoRecentOrders
      .map(
        (order) => `
        <tr>
          <td class="font-semibold text-slate-800">#${order.id}</td>
          <td>${order.customer}</td>
          <td>${order.package}</td>
          <td class="font-semibold text-slate-800">৳ ${order.amount.toLocaleString("en-US")}</td>
          <td><span class="admin-badge ${statusStyles[order.status]}">${order.status}</span></td>
          <td class="text-slate-500">${order.date}</td>
        </tr>`
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderStatCards();
    renderOrdersChart();
    renderStatusBreakdown();
    renderRecentOrders();
  });
})();

/* =========================================================================
   Orders page — demo data + rendering
   Guarded: only runs if #ordersTableBody exists (odres.html only).
   ========================================================================= */
(() => {
  "use strict";

  // Page guard — bail out immediately on any page that isn't Manage Orders.
  if (!document.getElementById("ordersTableBody")) return;

  const demoOrders = [
    { id: "328041", customer: "Rafiul Islam", phone: "01711223344", package: "240 Diamond", price: 158, status: "completed", date: "10-05-2026, 09:41 AM", playerId: "1953182195", transactionId: "TXN-20260510-041", method: "Wallet Pay" },
    { id: "328040", customer: "Sumaiya Akter", phone: "01822334455", package: "Weekly Voucher", price: 152, status: "pending", date: "10-05-2026, 09:22 AM", playerId: "2841093271", transactionId: "TXN-20260510-040", method: "Instant Pay" },
    { id: "328039", customer: "Tanvir Ahmed", phone: "01933445566", package: "50 Diamond", price: 35, status: "completed", date: "10-05-2026, 08:57 AM", playerId: "1092837465", transactionId: "TXN-20260510-039", method: "Wallet Pay" },
    { id: "328038", customer: "Nusrat Jahan", phone: "01644556677", package: "Monthly Membership", price: 790, status: "completed", date: "10-05-2026, 08:30 AM", playerId: "3849201827", transactionId: "TXN-20260510-038", method: "Wallet Pay" },
    { id: "328037", customer: "Kamrul Hasan", phone: "01555667788", package: "115 Diamond", price: 79, status: "failed", date: "09-05-2026, 11:52 PM", playerId: "4738291056", transactionId: "TXN-20260509-037", method: "Instant Pay" },
    { id: "328036", customer: "Farhana Yasmin", phone: "01766778899", package: "Level Up Pass", price: 190, status: "completed", date: "09-05-2026, 10:14 PM", playerId: "5647382910", transactionId: "TXN-20260509-036", method: "Wallet Pay" },
    { id: "328035", customer: "Shakil Mahmud", phone: "01877889900", package: "1090 Diamond", price: 716, status: "pending", date: "09-05-2026, 09:03 PM", playerId: "6738291047", transactionId: "TXN-20260509-035", method: "Wallet Pay" },
    { id: "328034", customer: "Ismat Ara", phone: "01988990011", package: "Evo Access", price: 129, status: "completed", date: "09-05-2026, 07:48 PM", playerId: "7849203817", transactionId: "TXN-20260509-034", method: "Instant Pay" },
    { id: "328033", customer: "Rakibul Hasan", phone: "01699001122", package: "Weekly Voucher", price: 152, status: "pending", date: "09-05-2026, 06:31 PM", playerId: "8920174635", transactionId: "TXN-20260509-033", method: "Wallet Pay" },
    { id: "328032", customer: "Mim Akter", phone: "01500112233", package: "610 Diamond", price: 400, status: "completed", date: "09-05-2026, 05:12 PM", playerId: "9012837465", transactionId: "TXN-20260509-032", method: "Instant Pay" },
    { id: "328031", customer: "Jahidul Islam", phone: "01611223345", package: "25 Diamond", price: 20, status: "failed", date: "09-05-2026, 03:47 PM", playerId: "1029384756", transactionId: "TXN-20260509-031", method: "Wallet Pay" },
    { id: "328030", customer: "Tasnim Rahman", phone: "01722334456", package: "Weekly Lite", price: 99, status: "completed", date: "09-05-2026, 02:03 PM", playerId: "2938475610", transactionId: "TXN-20260509-030", method: "Wallet Pay" },
  ];

  let filteredOrders = [...demoOrders];

  const statusStyles = {
    completed: "bg-emerald-50 text-emerald-600",
    pending: "bg-amber-50 text-amber-600",
    failed: "bg-red-50 text-brand-red",
  };

  const statusDetailText = {
    completed: "Delivered successfully",
    pending: "Waiting for admin approval",
    failed: "Payment failed or rejected",
  };

  function renderOrders() {
    const tbody = document.getElementById("ordersTableBody");
    const table = document.querySelector(".admin-table");
    const noOrdersMessage = document.getElementById("noOrdersMessage");
    document.getElementById("orderCount").textContent = `${filteredOrders.length} of ${demoOrders.length} orders`;

    if (filteredOrders.length === 0) {
      tbody.innerHTML = "";
      table.classList.add("hidden");
      noOrdersMessage.classList.remove("hidden");
      return;
    }

    table.classList.remove("hidden");
    noOrdersMessage.classList.add("hidden");

    tbody.innerHTML = filteredOrders
      .map((order) => {
        const isPending = order.status === "pending";
        return `
        <tr>
          <td class="font-semibold text-slate-800">#${order.id}</td>
          <td>${order.customer}</td>
          <td>${order.package}</td>
          <td class="font-semibold text-slate-800">৳ ${order.price.toLocaleString("en-US")}</td>
          <td><span class="admin-badge ${statusStyles[order.status]}">${order.status}</span></td>
          <td class="text-slate-500">${order.date}</td>
          <td>
            <div class="flex items-center justify-end gap-1.5">
              <button type="button" class="admin-action-btn view-order-btn" data-order-id="${order.id}" aria-label="View order">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
              <button type="button" class="admin-action-btn is-approve approve-order-btn ${isPending ? "" : "opacity-30 pointer-events-none"}" data-order-id="${order.id}" aria-label="Approve order">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="m5 12 5 5L20 7"/></svg>
              </button>
              <button type="button" class="admin-action-btn is-reject reject-order-btn ${isPending ? "" : "opacity-30 pointer-events-none"}" data-order-id="${order.id}" aria-label="Reject order">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>
          </td>
        </tr>`;
      })
      .join("");

    tbody.querySelectorAll(".view-order-btn").forEach((btn) => {
      btn.addEventListener("click", () => openOrderPanel(btn.getAttribute("data-order-id")));
    });
    tbody.querySelectorAll(".approve-order-btn").forEach((btn) => {
      btn.addEventListener("click", () => setOrderStatus(btn.getAttribute("data-order-id"), "completed"));
    });
    tbody.querySelectorAll(".reject-order-btn").forEach((btn) => {
      btn.addEventListener("click", () => setOrderStatus(btn.getAttribute("data-order-id"), "failed"));
    });
  }

  function applyFilters() {
    const query = document.getElementById("orderSearch").value.trim().toLowerCase();
    const status = document.getElementById("statusFilter").value;

    filteredOrders = demoOrders.filter((order) => {
      const matchesQuery =
        !query ||
        order.id.includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.package.toLowerCase().includes(query) ||
        order.transactionId.toLowerCase().includes(query);
      const matchesStatus = !status || order.status === status;
      return matchesQuery && matchesStatus;
    });

    renderOrders();
  }

  const panel = document.getElementById("orderPanel");
  const panelBackdrop = document.getElementById("orderPanelBackdrop");

  function openOrderPanel(orderId) {
    const order = demoOrders.find((o) => o.id === orderId);
    if (!order) return;

    document.getElementById("orderPanelContent").innerHTML = `
      <div class="flex items-start justify-between">
        <div>
          <p class="text-xs text-slate-500 uppercase font-semibold">Order ID</p>
          <p class="font-display font-bold text-brand-red text-lg">#${order.id}</p>
        </div>
        <span class="admin-badge ${statusStyles[order.status]}">${order.status}</span>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Customer</p>
        <p class="text-slate-700">${order.customer}</p>
        <p class="text-slate-400 text-xs mt-0.5">${order.phone}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Date</p>
        <p class="text-slate-700">${order.date}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Package</p>
        <p class="font-semibold text-slate-800">${order.package}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Price</p>
        <p class="font-display font-bold text-brand-red text-lg">৳ ${order.price.toLocaleString("en-US")}</p>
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
        <p class="text-slate-700">${order.method}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-2">Status Details</p>
        <p class="text-sm text-slate-700 bg-slate-100 rounded px-2.5 py-1.5">${statusDetailText[order.status]}</p>
      </div>`;

    const actions = document.getElementById("orderPanelActions");
    if (order.status === "pending") {
      actions.innerHTML = `
        <button type="button" id="panelApproveBtn" class="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg py-2.5 text-sm transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="m5 12 5 5L20 7"/></svg>
          Approve
        </button>
        <button type="button" id="panelRejectBtn" class="flex-1 flex items-center justify-center gap-1.5 bg-brand-red hover:bg-red-600 text-white font-semibold rounded-lg py-2.5 text-sm transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M18 6 6 18M6 6l12 12"/></svg>
          Reject
        </button>`;
      document.getElementById("panelApproveBtn").addEventListener("click", () => {
        setOrderStatus(order.id, "completed");
        closeOrderPanel();
      });
      document.getElementById("panelRejectBtn").addEventListener("click", () => {
        setOrderStatus(order.id, "failed");
        closeOrderPanel();
      });
    } else {
      actions.innerHTML = `
        <button type="button" id="panelCloseFooterBtn" class="flex-1 border border-slate-300 rounded-lg py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
          Close
        </button>`;
      document.getElementById("panelCloseFooterBtn").addEventListener("click", closeOrderPanel);
    }

    panelBackdrop.classList.remove("hidden");
    requestAnimationFrame(() => {
      panelBackdrop.classList.add("is-open");
      panel.classList.add("is-open");
    });
    panelBackdrop.setAttribute("aria-hidden", "false");
    panel.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeOrderPanel() {
    panelBackdrop.classList.remove("is-open");
    panel.classList.remove("is-open");
    panelBackdrop.setAttribute("aria-hidden", "true");
    panel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => panelBackdrop.classList.add("hidden"), 300);
  }

  function setOrderStatus(orderId, newStatus) {
    const order = demoOrders.find((o) => o.id === orderId);
    if (!order) return;
    order.status = newStatus;
    applyFilters();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("orderSearch").addEventListener("input", applyFilters);
    document.getElementById("statusFilter").addEventListener("change", applyFilters);
    document.getElementById("closeOrderPanel").addEventListener("click", closeOrderPanel);
    panelBackdrop.addEventListener("click", closeOrderPanel);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeOrderPanel();
    });
    renderOrders();
  });
})();

/* =========================================================================
   Products / Categories page — demo data + rendering
   Guarded: only runs if #categoryList exists (products.html only).

   Data model:
   category = { id, title, image (data URL or placeholder URL), packages[], subcategories[] }
   subcategory = { id, title, packages[] }
   package = { id, label, price, discount (%), stock (qty), visible (bool) }
   ========================================================================= */
(() => {
  "use strict";

  // Page guard — bail out immediately on any page that isn't Products.
  if (!document.getElementById("categoryList")) return;

  const demoCategories = [
    {
      id: "ff-topup-bd",
      title: "Free Fire TopUp (BD)",
      image: "https://placehold.co/80x80/7c1fa0/ffffff?text=ID+Code",
      packages: [
        { id: "monthly", label: "Monthly", price: 790, discount: 10, stock: 42, visible: true },
        { id: "weekly", label: "Weekly", price: 158, discount: 0, stock: 65, visible: true },
        { id: "d50", label: "50 Diamond", price: 35, discount: 0, stock: 120, visible: true },
        { id: "d25", label: "25 Diamond", price: 20, discount: 0, stock: 0, visible: true },
        { id: "d115", label: "115 Diamond", price: 79, discount: 0, stock: 88, visible: true },
        { id: "d240", label: "240 Diamond", price: 158, discount: 15, stock: 30, visible: true },
        { id: "d355", label: "355 Diamond", price: 237, discount: 0, stock: 12, visible: false },
        { id: "d480", label: "480 Diamond", price: 316, discount: 0, stock: 9, visible: true },
      ],
      subcategories: [
        {
          id: "ff-lite-diamonds",
          title: "Lite Diamond Packs",
          packages: [
            { id: "d10", label: "10 Diamond", price: 10, discount: 0, stock: 200, visible: true },
            { id: "d5", label: "5 Diamond", price: 6, discount: 0, stock: 150, visible: true },
          ],
        },
      ],
    },
    {
      id: "weekly-monthly-combo",
      title: "Weekly & Monthly Combo",
      image: "https://placehold.co/80x80/b45309/ffffff?text=Combo",
      packages: [
        { id: "weekly-combo", label: "Weekly Membership", price: 158, discount: 0, stock: 55, visible: true },
        { id: "monthly-combo", label: "Monthly Membership", price: 790, discount: 20, stock: 18, visible: true },
      ],
      subcategories: [],
    },
    {
      id: "weekly-lite-bd",
      title: "Weekly Lite (BD Server)",
      image: "https://placehold.co/80x80/1d4ed8/ffffff?text=Lite",
      packages: [{ id: "weekly-lite", label: "Weekly Lite", price: 99, discount: 0, stock: 40, visible: true }],
      subcategories: [],
    },
    {
      id: "new-level-up-pass",
      title: "New Level Up Pass",
      image: "https://placehold.co/80x80/9d174d/ffffff?text=Level+Up",
      packages: [{ id: "level-up-pass", label: "Level Up Pass", price: 190, discount: 0, stock: 25, visible: true }],
      subcategories: [],
    },
    {
      id: "e-badge-evo-access",
      title: "E-Badge/Evo Access (BD)",
      image: "https://placehold.co/80x80/be123c/ffffff?text=Evo",
      packages: [{ id: "evo-access", label: "Evo Access", price: 129, discount: 0, stock: 0, visible: true }],
      subcategories: [],
    },
  ];

  const expandedIds = new Set([demoCategories[0].id]);

  // Discount is stored as a percentage (0 = no discount). This computes the
  // final price a customer would pay; swap for server-calculated values once
  // there's a real backend.
  function getFinalPrice(pkg) {
    const discount = Number(pkg.discount) || 0;
    if (discount <= 0) return pkg.price;
    return Math.round(pkg.price - (pkg.price * discount) / 100);
  }

  function findCategory(categoryId) {
    return demoCategories.find((c) => c.id === categoryId);
  }

  // Resolves the array a package lives in — either a category's own
  // `packages`, or a specific subcategory's `packages` if subcategoryId is given.
  function findPackageOwner(categoryId, subcategoryId) {
    const category = findCategory(categoryId);
    if (!category) return null;
    if (!subcategoryId) return category;
    return category.subcategories.find((s) => s.id === subcategoryId) || null;
  }

  function findPackage(categoryId, subcategoryId, packageId) {
    const owner = findPackageOwner(categoryId, subcategoryId);
    return owner?.packages.find((p) => p.id === packageId) || null;
  }

  /* ---------------------------------------------------------------------
      Render: a package table (reused for both category-level and
      subcategory-level package lists).
      --------------------------------------------------------------------- */
  function renderPackageTable(categoryId, subcategoryId, packages) {
    const subAttr = subcategoryId ? ` data-subcategory-id="${subcategoryId}"` : "";
    return `
      <div class="admin-scroll-x">
        <table class="admin-table w-full">
          <thead>
            <tr>
              <th>Package</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Visibility</th>
              <th class="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            ${packages
              .map((pkg) => {
                const discount = Number(pkg.discount) || 0;
                const finalPrice = getFinalPrice(pkg);
                const priceCell = discount > 0
                  ? `
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="font-semibold text-brand-red">৳ ${finalPrice.toLocaleString("en-US")}</span>
                      <span class="text-xs text-slate-400 line-through">৳ ${pkg.price.toLocaleString("en-US")}</span>
                      <span class="admin-badge bg-emerald-50 text-emerald-600">-${discount}%</span>
                    </div>`
                  : `<span class="font-semibold text-brand-red">৳ ${pkg.price.toLocaleString("en-US")}</span>`;
                const stock = Number(pkg.stock) || 0;
                const stockBadge = stock > 0
                  ? `<span class="admin-badge bg-emerald-50 text-emerald-600">In Stock</span> <span class="text-xs text-slate-400">(${stock})</span>`
                  : `<span class="admin-badge bg-red-50 text-brand-red">Out of Stock</span>`;
                return `
              <tr>
                <td class="font-medium text-slate-800">${pkg.label}</td>
                <td>${priceCell}</td>
                <td class="whitespace-nowrap">${stockBadge}</td>
                <td>
                  <label class="admin-switch" title="${pkg.visible ? "Visible — click to hide" : "Hidden — click to show"}">
                    <input type="checkbox" class="toggle-visible-input" data-category-id="${categoryId}"${subAttr} data-package-id="${pkg.id}" ${pkg.visible ? "checked" : ""} />
                    <span class="admin-switch-track"></span>
                  </label>
                </td>
                <td>
                  <div class="flex items-center justify-end gap-1.5">
                    <button type="button" class="admin-action-btn edit-package-btn" data-category-id="${categoryId}"${subAttr} data-package-id="${pkg.id}" aria-label="Edit package">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" /></svg>
                    </button>
                    <button type="button" class="admin-action-btn is-reject delete-package-btn" data-category-id="${categoryId}"${subAttr} data-package-id="${pkg.id}" aria-label="Delete package">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" /></svg>
                    </button>
                  </div>
                </td>
              </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="px-5 py-3.5">
        <button type="button" class="add-package-btn flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:underline" data-category-id="${categoryId}"${subAttr}>
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M12 5v14M5 12h14" /></svg>
          Add Package
        </button>
      </div>`;
  }

  /* ---------------------------------------------------------------------
      Render: category list (with nested subcategories)
      --------------------------------------------------------------------- */
  function renderCategories() {
    const list = document.getElementById("categoryList");
    document.getElementById("categoryCount").textContent = demoCategories.length;
    document.getElementById("subcategoryCount").textContent = demoCategories.reduce((sum, c) => sum + c.subcategories.length, 0);
    document.getElementById("packageCount").textContent = demoCategories.reduce(
      (sum, c) => sum + c.packages.length + c.subcategories.reduce((s, sub) => s + sub.packages.length, 0),
      0
    );

    list.innerHTML = demoCategories
      .map((category) => {
        const isOpen = expandedIds.has(category.id);
        const totalPackages = category.packages.length + category.subcategories.reduce((s, sub) => s + sub.packages.length, 0);

        const subcategoriesHtml = category.subcategories.length
          ? `
            <div class="px-5 pb-4 space-y-3">
              <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide pt-3">Subcategories</p>
              ${category.subcategories
                .map(
                  (sub) => `
                <div class="border border-slate-200 rounded-lg overflow-hidden">
                  <div class="flex items-center gap-3 px-4 py-3 bg-slate-50/60">
                    <div class="flex-1 min-w-0">
                      <p class="font-semibold text-slate-800 truncate">${sub.title}</p>
                      <p class="text-xs text-slate-400 mt-0.5">${sub.packages.length} package${sub.packages.length === 1 ? "" : "s"}</p>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                      <button type="button" class="admin-action-btn edit-subcategory-btn" data-category-id="${category.id}" data-subcategory-id="${sub.id}" aria-label="Edit subcategory">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" /></svg>
                      </button>
                      <button type="button" class="admin-action-btn is-reject delete-subcategory-btn" data-category-id="${category.id}" data-subcategory-id="${sub.id}" aria-label="Delete subcategory">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" /></svg>
                      </button>
                    </div>
                  </div>
                  ${renderPackageTable(category.id, sub.id, sub.packages)}
                </div>`
                )
                .join("")}
            </div>`
          : "";

        return `
        <article class="admin-card overflow-hidden" data-category-id="${category.id}">
          <button type="button" class="category-toggle w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-slate-50/60 transition-colors" data-category-id="${category.id}">
            <img src="${category.image}" alt="" class="w-12 h-12 rounded-lg object-cover shrink-0" />
            <div class="flex-1 min-w-0">
              <p class="font-display font-bold text-slate-900 truncate">${category.title}</p>
              <p class="text-xs text-slate-400 mt-0.5">${totalPackages} package${totalPackages === 1 ? "" : "s"}${category.subcategories.length ? ` · ${category.subcategories.length} subcategor${category.subcategories.length === 1 ? "y" : "ies"}` : ""}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0" onclick="event.stopPropagation()">
              <button type="button" class="admin-action-btn add-subcategory-btn" data-category-id="${category.id}" aria-label="Add subcategory" title="Add subcategory">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path stroke-linecap="round" d="M12 11v5M9.5 13.5h5"/></svg>
              </button>
              <button type="button" class="admin-action-btn edit-category-btn" data-category-id="${category.id}" aria-label="Edit category">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" /></svg>
              </button>
              <button type="button" class="admin-action-btn is-reject delete-category-btn" data-category-id="${category.id}" aria-label="Delete category">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" /></svg>
              </button>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-slate-400 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          <div class="${isOpen ? "" : "hidden"} border-t border-slate-100">
            ${renderPackageTable(category.id, null, category.packages)}
            ${subcategoriesHtml}
          </div>
        </article>`;
      })
      .join("");

    attachCategoryEvents();
  }

  function attachCategoryEvents() {
    document.querySelectorAll(".category-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-category-id");
        expandedIds.has(id) ? expandedIds.delete(id) : expandedIds.add(id);
        renderCategories();
      });
    });

    document.querySelectorAll(".edit-category-btn").forEach((btn) => {
      btn.addEventListener("click", () => openCategoryModal(btn.getAttribute("data-category-id")));
    });

    document.querySelectorAll(".delete-category-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = findCategory(btn.getAttribute("data-category-id"));
        openDeleteConfirm(`"${category?.title}" ক্যাটাগরিটি ডিলিট করতে চান?`);
      });
    });

    document.querySelectorAll(".add-subcategory-btn").forEach((btn) => {
      btn.addEventListener("click", () => openSubcategoryModal(btn.getAttribute("data-category-id"), null));
    });

    document.querySelectorAll(".edit-subcategory-btn").forEach((btn) => {
      btn.addEventListener("click", () => openSubcategoryModal(btn.getAttribute("data-category-id"), btn.getAttribute("data-subcategory-id")));
    });

    document.querySelectorAll(".delete-subcategory-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = findCategory(btn.getAttribute("data-category-id"));
        const sub = category?.subcategories.find((s) => s.id === btn.getAttribute("data-subcategory-id"));
        openDeleteConfirm(`"${sub?.title}" সাবক্যাটাগরিটি ডিলিট করতে চান?`);
      });
    });

    document.querySelectorAll(".add-package-btn").forEach((btn) => {
      btn.addEventListener("click", () =>
        openPackageModal(btn.getAttribute("data-category-id"), null, btn.getAttribute("data-subcategory-id"))
      );
    });

    document.querySelectorAll(".edit-package-btn").forEach((btn) => {
      btn.addEventListener("click", () =>
        openPackageModal(btn.getAttribute("data-category-id"), btn.getAttribute("data-package-id"), btn.getAttribute("data-subcategory-id"))
      );
    });

    document.querySelectorAll(".delete-package-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pkg = findPackage(btn.getAttribute("data-category-id"), btn.getAttribute("data-subcategory-id"), btn.getAttribute("data-package-id"));
        openDeleteConfirm(`"${pkg?.label}" প্যাকেজটি ডিলিট করতে চান?`);
      });
    });

    // Visibility toggle acts immediately (like Ban/Unban elsewhere) — it's a
    // quick action, not a full edit, so it updates the in-memory data live.
    document.querySelectorAll(".toggle-visible-input").forEach((input) => {
      input.addEventListener("change", () => {
        const pkg = findPackage(
          input.getAttribute("data-category-id"),
          input.getAttribute("data-subcategory-id"),
          input.getAttribute("data-package-id")
        );
        if (!pkg) return;
        pkg.visible = input.checked;
        renderCategories();
      });
    });
  }

  /* ---------------------------------------------------------------------
      Category modal (Add / Edit) — includes file-upload image preview.
      Save just logs the intended payload and closes (no backend wired).
      --------------------------------------------------------------------- */
  const categoryModal = document.getElementById("categoryModal");
  const categoryForm = document.getElementById("categoryForm");
  const categoryImageFile = document.getElementById("categoryImageFile");
  const categoryImageFileLabel = document.getElementById("categoryImageFileLabel");
  const categoryImagePreview = document.getElementById("categoryImagePreview");
  const defaultCategoryImage = "https://placehold.co/80x80";

  // Holds the uploaded image as a base64 data URL for this modal session.
  // In a real backend this file would be sent as multipart/form-data instead.
  let pendingCategoryImageDataUrl = "";

  function readImageFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      pendingCategoryImageDataUrl = event.target.result;
      categoryImagePreview.src = pendingCategoryImageDataUrl;
      categoryImageFileLabel.textContent = file.name;
    };
    reader.readAsDataURL(file);
  }

  function openCategoryModal(categoryId) {
    const category = findCategory(categoryId);
    document.getElementById("categoryModalTitle").textContent = category ? "Edit Category" : "Add Category";
    document.getElementById("categoryTitleInput").value = category?.title || "";
    pendingCategoryImageDataUrl = category?.image || "";
    categoryImagePreview.src = pendingCategoryImageDataUrl || defaultCategoryImage;
    categoryImageFileLabel.textContent = "Click to upload image";
    categoryImageFile.value = "";
    categoryForm.dataset.editingId = categoryId || "";
    categoryModal.classList.remove("hidden");
  }

  function closeCategoryModal() {
    categoryModal.classList.add("hidden");
    categoryForm.reset();
    pendingCategoryImageDataUrl = "";
    categoryImageFileLabel.textContent = "Click to upload image";
  }

  /* ---------------------------------------------------------------------
      Subcategory modal (Add / Edit)
      --------------------------------------------------------------------- */
  const subcategoryModal = document.getElementById("subcategoryModal");
  const subcategoryForm = document.getElementById("subcategoryForm");

  function openSubcategoryModal(categoryId, subcategoryId) {
    const category = findCategory(categoryId);
    const sub = category?.subcategories.find((s) => s.id === subcategoryId);
    document.getElementById("subcategoryModalTitle").textContent = sub ? "Edit Subcategory" : "Add Subcategory";
    document.getElementById("subcategoryParentName").textContent = category?.title || "—";
    document.getElementById("subcategoryTitleInput").value = sub?.title || "";
    subcategoryForm.dataset.categoryId = categoryId || "";
    subcategoryForm.dataset.editingId = subcategoryId || "";
    subcategoryModal.classList.remove("hidden");
  }

  function closeSubcategoryModal() {
    subcategoryModal.classList.add("hidden");
    subcategoryForm.reset();
  }

  /* ---------------------------------------------------------------------
      Package modal (Add / Edit) — now also carries stock + visibility.
      --------------------------------------------------------------------- */
  const packageModal = document.getElementById("packageModal");
  const packageForm = document.getElementById("packageForm");

  function openPackageModal(categoryId, packageId, subcategoryId) {
    const pkg = findPackage(categoryId, subcategoryId, packageId);
    document.getElementById("packageModalTitle").textContent = pkg ? "Edit Package" : "Add Package";
    document.getElementById("packageLabelInput").value = pkg?.label || "";
    document.getElementById("packagePriceInput").value = pkg?.price ?? "";
    document.getElementById("packageDiscountInput").value = pkg?.discount || "";
    document.getElementById("packageStockInput").value = pkg?.stock ?? "";
    document.getElementById("packageVisibleInput").checked = pkg ? !!pkg.visible : true;
    packageForm.dataset.categoryId = categoryId || "";
    packageForm.dataset.subcategoryId = subcategoryId || "";
    packageForm.dataset.editingId = packageId || "";
    packageModal.classList.remove("hidden");
  }

  function closePackageModal() {
    packageModal.classList.add("hidden");
    packageForm.reset();
  }

  const deleteConfirmModal = document.getElementById("deleteConfirmModal");

  function openDeleteConfirm(message) {
    document.getElementById("deleteConfirmText").textContent = message;
    deleteConfirmModal.classList.remove("hidden");
  }

  function closeDeleteConfirm() {
    deleteConfirmModal.classList.add("hidden");
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("addCategoryBtn").addEventListener("click", () => openCategoryModal(null));
    document.getElementById("closeCategoryModal").addEventListener("click", closeCategoryModal);
    document.getElementById("cancelCategoryBtn").addEventListener("click", closeCategoryModal);
    categoryModal.addEventListener("click", (e) => { if (e.target === categoryModal) closeCategoryModal(); });
    categoryImageFile.addEventListener("change", (e) => readImageFile(e.target.files[0]));

    categoryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      console.info("[demo] Category saved (no backend wired yet)", {
        editingId: categoryForm.dataset.editingId || "(new category)",
        title: document.getElementById("categoryTitleInput").value,
        imageUploaded: !!pendingCategoryImageDataUrl,
      });
      closeCategoryModal();
    });

    document.getElementById("closeSubcategoryModal").addEventListener("click", closeSubcategoryModal);
    document.getElementById("cancelSubcategoryBtn").addEventListener("click", closeSubcategoryModal);
    subcategoryModal.addEventListener("click", (e) => { if (e.target === subcategoryModal) closeSubcategoryModal(); });

    subcategoryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      console.info("[demo] Subcategory saved (no backend wired yet)", {
        categoryId: subcategoryForm.dataset.categoryId,
        editingId: subcategoryForm.dataset.editingId || "(new subcategory)",
        title: document.getElementById("subcategoryTitleInput").value,
      });
      closeSubcategoryModal();
    });

    document.getElementById("closePackageModal").addEventListener("click", closePackageModal);
    document.getElementById("cancelPackageBtn").addEventListener("click", closePackageModal);
    packageModal.addEventListener("click", (e) => { if (e.target === packageModal) closePackageModal(); });

    packageForm.addEventListener("submit", (event) => {
      event.preventDefault();
      console.info("[demo] Package saved (no backend wired yet)", {
        categoryId: packageForm.dataset.categoryId,
        subcategoryId: packageForm.dataset.subcategoryId || "(none)",
        editingId: packageForm.dataset.editingId || "(new package)",
        label: document.getElementById("packageLabelInput").value,
        price: document.getElementById("packagePriceInput").value,
        discount: document.getElementById("packageDiscountInput").value || 0,
        stock: document.getElementById("packageStockInput").value || 0,
        visible: document.getElementById("packageVisibleInput").checked,
      });
      closePackageModal();
    });

    document.getElementById("cancelDeleteBtn").addEventListener("click", closeDeleteConfirm);
    document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
      console.info("[demo] Delete confirmed (no backend wired yet — nothing removed)");
      closeDeleteConfirm();
    });
    deleteConfirmModal.addEventListener("click", (e) => { if (e.target === deleteConfirmModal) closeDeleteConfirm(); });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeCategoryModal();
      closeSubcategoryModal();
      closePackageModal();
      closeDeleteConfirm();
    });

    renderCategories();
  });
})();


/* =========================================================================
   Manage Users page — demo data + rendering
   Guarded: only runs if #usersTableBody exists (users.html only).
   ========================================================================= */
(() => {
  "use strict";

  // Page guard — bail out immediately on any page that isn't Manage Users.
  if (!document.getElementById("usersTableBody")) return;

  const demoUsers = [
    { id: "U1001", name: "Rafiul Islam", email: "rafiul.islam@example.com", phone: "01711223344", balance: 1250, status: "active", joined: "12-01-2026" },
    { id: "U1002", name: "Sumaiya Akter", email: "sumaiya.akter@example.com", phone: "01822334455", balance: 340, status: "active", joined: "18-01-2026" },
    { id: "U1003", name: "Tanvir Ahmed", email: "tanvir.ahmed@example.com", phone: "01933445566", balance: 0, status: "banned", joined: "22-01-2026" },
    { id: "U1004", name: "Nusrat Jahan", email: "nusrat.jahan@example.com", phone: "01644556677", balance: 2890, status: "active", joined: "02-02-2026" },
    { id: "U1005", name: "Kamrul Hasan", email: "kamrul.hasan@example.com", phone: "01555667788", balance: 75, status: "active", joined: "09-02-2026" },
    { id: "U1006", name: "Farhana Yasmin", email: "farhana.yasmin@example.com", phone: "01766778899", balance: 520, status: "active", joined: "14-02-2026" },
    { id: "U1007", name: "Shakil Mahmud", email: "shakil.mahmud@example.com", phone: "01877889900", balance: 0, status: "banned", joined: "20-02-2026" },
    { id: "U1008", name: "Ismat Ara", email: "ismat.ara@example.com", phone: "01988990011", balance: 1690, status: "active", joined: "27-02-2026" },
    { id: "U1009", name: "Rakibul Hasan", email: "rakibul.hasan@example.com", phone: "01699001122", balance: 210, status: "active", joined: "05-03-2026" },
    { id: "U1010", name: "Mim Akter", email: "mim.akter@example.com", phone: "01500112233", balance: 4400, status: "active", joined: "11-03-2026" },
    { id: "U1011", name: "Jahidul Islam", email: "jahidul.islam@example.com", phone: "01611223345", balance: 0, status: "banned", joined: "19-03-2026" },
    { id: "U1012", name: "Tasnim Rahman", email: "tasnim.rahman@example.com", phone: "01722334456", balance: 980, status: "active", joined: "25-03-2026" },
  ];

  let filteredUsers = [...demoUsers];

  const statusStyles = {
    active: "bg-emerald-50 text-emerald-600",
    banned: "bg-red-50 text-brand-red",
  };

  function renderStats() {
    const total = demoUsers.length;
    const active = demoUsers.filter((u) => u.status === "active").length;
    const banned = demoUsers.filter((u) => u.status === "banned").length;
    const totalBalance = demoUsers.reduce((sum, u) => sum + u.balance, 0);

    document.getElementById("statTotalUsers").textContent = total.toLocaleString("en-US");
    document.getElementById("statActiveUsers").textContent = active.toLocaleString("en-US");
    document.getElementById("statBannedUsers").textContent = banned.toLocaleString("en-US");
    document.getElementById("statTotalBalance").textContent = `৳ ${totalBalance.toLocaleString("en-US")}`;
  }

  function renderUsers() {
    const tbody = document.getElementById("usersTableBody");
    const table = document.querySelector(".admin-table");
    const noUsersMessage = document.getElementById("noUsersMessage");
    document.getElementById("userCount").textContent = `${filteredUsers.length} of ${demoUsers.length} users`;

    if (filteredUsers.length === 0) {
      tbody.innerHTML = "";
      table.classList.add("hidden");
      noUsersMessage.classList.remove("hidden");
      return;
    }

    table.classList.remove("hidden");
    noUsersMessage.classList.add("hidden");

    tbody.innerHTML = filteredUsers
      .map((user) => {
        const isBanned = user.status === "banned";
        return `
        <tr>
          <td class="font-semibold text-slate-800">${user.name}</td>
          <td class="text-slate-500">${user.email}</td>
          <td class="text-slate-500">${user.phone}</td>
          <td class="font-semibold text-slate-800">৳ ${user.balance.toLocaleString("en-US")}</td>
          <td><span class="admin-badge ${statusStyles[user.status]}">${user.status}</span></td>
          <td class="text-slate-500">${user.joined}</td>
          <td>
            <div class="flex items-center justify-end gap-1.5">
              <button type="button" class="admin-action-btn view-user-btn" data-user-id="${user.id}" aria-label="View user">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
              <button type="button" class="admin-action-btn edit-user-btn" data-user-id="${user.id}" aria-label="Edit user">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" /></svg>
              </button>
              <button type="button" class="admin-action-btn is-reject toggle-ban-btn" data-user-id="${user.id}" aria-label="${isBanned ? "Unban user" : "Ban user"}">
                ${isBanned
                  ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="m5 12 5 5L20 7"/></svg>`
                  : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" d="m6.5 6.5 11 11"/></svg>`}
              </button>
            </div>
          </td>
        </tr>`;
      })
      .join("");

    tbody.querySelectorAll(".view-user-btn").forEach((btn) => {
      btn.addEventListener("click", () => openUserPanel(btn.getAttribute("data-user-id")));
    });
    tbody.querySelectorAll(".edit-user-btn").forEach((btn) => {
      btn.addEventListener("click", () => openUserPanel(btn.getAttribute("data-user-id")));
    });
    tbody.querySelectorAll(".toggle-ban-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const user = demoUsers.find((u) => u.id === btn.getAttribute("data-user-id"));
        if (!user) return;
        setUserStatus(user.id, user.status === "banned" ? "active" : "banned");
      });
    });
  }

  function applyFilters() {
    const query = document.getElementById("userSearch").value.trim().toLowerCase();
    const status = document.getElementById("userStatusFilter").value;

    filteredUsers = demoUsers.filter((user) => {
      const matchesQuery =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.phone.includes(query);
      const matchesStatus = !status || user.status === status;
      return matchesQuery && matchesStatus;
    });

    renderUsers();
  }

  const panel = document.getElementById("userPanel");
  const panelBackdrop = document.getElementById("userPanelBackdrop");

  function openUserPanel(userId) {
    const user = demoUsers.find((u) => u.id === userId);
    if (!user) return;

    document.getElementById("userPanelContent").innerHTML = `
      <div class="flex items-start justify-between">
        <div>
          <p class="text-xs text-slate-500 uppercase font-semibold">User ID</p>
          <p class="font-display font-bold text-brand-red text-lg">${user.id}</p>
        </div>
        <span class="admin-badge ${statusStyles[user.status]}">${user.status}</span>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Name</p>
        <p class="text-slate-700">${user.name}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Email</p>
        <p class="text-slate-700">${user.email}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Phone</p>
        <p class="text-slate-700">${user.phone}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Balance</p>
        <p class="font-display font-bold text-brand-red text-lg">৳ ${user.balance.toLocaleString("en-US")}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Joined Date</p>
        <p class="text-slate-700">${user.joined}</p>
      </div>`;

    const actions = document.getElementById("userPanelActions");
    const isBanned = user.status === "banned";
    actions.innerHTML = `
      <button type="button" id="panelToggleBanBtn" class="flex-1 flex items-center justify-center gap-1.5 ${isBanned ? "bg-emerald-600 hover:bg-emerald-700" : "bg-brand-red hover:bg-red-600"} text-white font-semibold rounded-lg py-2.5 text-sm transition-colors">
        ${isBanned ? "Unban User" : "Ban User"}
      </button>
      <button type="button" id="panelCloseFooterBtn" class="flex-1 border border-slate-300 rounded-lg py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
        Close
      </button>`;

    document.getElementById("panelToggleBanBtn").addEventListener("click", () => {
      setUserStatus(user.id, isBanned ? "active" : "banned");
      closeUserPanel();
    });
    document.getElementById("panelCloseFooterBtn").addEventListener("click", closeUserPanel);

    panelBackdrop.classList.remove("hidden");
    requestAnimationFrame(() => {
      panelBackdrop.classList.add("is-open");
      panel.classList.add("is-open");
    });
    panelBackdrop.setAttribute("aria-hidden", "false");
    panel.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeUserPanel() {
    panelBackdrop.classList.remove("is-open");
    panel.classList.remove("is-open");
    panelBackdrop.setAttribute("aria-hidden", "true");
    panel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => panelBackdrop.classList.add("hidden"), 300);
  }

  function setUserStatus(userId, newStatus) {
    const user = demoUsers.find((u) => u.id === userId);
    if (!user) return;
    user.status = newStatus;
    renderStats();
    applyFilters();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("closeUserPanel").addEventListener("click", closeUserPanel);
    panelBackdrop.addEventListener("click", closeUserPanel);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeUserPanel();
    });
    document.getElementById("userSearch").addEventListener("input", applyFilters);
    document.getElementById("userStatusFilter").addEventListener("change", applyFilters);

    renderStats();
    renderUsers();
  });
})();

/* =========================================================================
   Manage Transactions page — demo data + rendering
   Guarded: only runs if #txnTableBody exists (transactions.html only).
   ========================================================================= */
(() => {
  "use strict";

  // Page guard — bail out immediately on any page that isn't Transactions.
  if (!document.getElementById("txnTableBody")) return;

  const demoTransactions = [
    { id: "TXN-20260510-041", user: "Rafiul Islam", amount: 158, method: "Wallet Pay", status: "success", date: "10-05-2026, 09:41 AM" },
    { id: "TXN-20260510-040", user: "Sumaiya Akter", amount: 152, method: "bKash", status: "pending", date: "10-05-2026, 09:22 AM" },
    { id: "TXN-20260510-039", user: "Tanvir Ahmed", amount: 35, method: "Wallet Pay", status: "success", date: "10-05-2026, 08:57 AM" },
    { id: "TXN-20260510-038", user: "Nusrat Jahan", amount: 790, method: "Nagad", status: "success", date: "10-05-2026, 08:30 AM" },
    { id: "TXN-20260509-037", user: "Kamrul Hasan", amount: 79, method: "bKash", status: "failed", date: "09-05-2026, 11:52 PM" },
    { id: "TXN-20260509-036", user: "Farhana Yasmin", amount: 190, method: "Wallet Pay", status: "success", date: "09-05-2026, 10:14 PM" },
    { id: "TXN-20260509-035", user: "Shakil Mahmud", amount: 716, method: "Nagad", status: "pending", date: "09-05-2026, 09:03 PM" },
    { id: "TXN-20260509-034", user: "Ismat Ara", amount: 129, method: "bKash", status: "success", date: "09-05-2026, 07:48 PM" },
    { id: "TXN-20260509-033", user: "Rakibul Hasan", amount: 152, method: "Wallet Pay", status: "pending", date: "09-05-2026, 06:31 PM" },
    { id: "TXN-20260509-032", user: "Mim Akter", amount: 400, method: "Nagad", status: "success", date: "09-05-2026, 05:12 PM" },
    { id: "TXN-20260509-031", user: "Jahidul Islam", amount: 20, method: "bKash", status: "failed", date: "09-05-2026, 03:47 PM" },
    { id: "TXN-20260509-030", user: "Tasnim Rahman", amount: 99, method: "Wallet Pay", status: "success", date: "09-05-2026, 02:03 PM" },
  ];

  let filteredTxns = [...demoTransactions];

  const statusStyles = {
    success: "bg-emerald-50 text-emerald-600",
    pending: "bg-amber-50 text-amber-600",
    failed: "bg-red-50 text-brand-red",
  };

  // Demo dates look like "10-05-2026, 09:41 AM" (DD-MM-YYYY). This parses
  // just the date part into a real Date object so the date-range filter
  // can compare against <input type="date"> values (YYYY-MM-DD).
  function parseDemoDate(dateStr) {
    const [datePart] = dateStr.split(",");
    const [day, month, year] = datePart.trim().split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function renderStats() {
    const total = demoTransactions.length;
    const success = demoTransactions.filter((t) => t.status === "success").length;
    const pending = demoTransactions.filter((t) => t.status === "pending").length;
    const totalVolume = demoTransactions
      .filter((t) => t.status === "success")
      .reduce((sum, t) => sum + t.amount, 0);

    document.getElementById("statTotalTxns").textContent = total.toLocaleString("en-US");
    document.getElementById("statSuccessTxns").textContent = success.toLocaleString("en-US");
    document.getElementById("statPendingTxns").textContent = pending.toLocaleString("en-US");
    document.getElementById("statTotalVolume").textContent = `৳ ${totalVolume.toLocaleString("en-US")}`;
  }

  function renderTxns() {
    const tbody = document.getElementById("txnTableBody");
    const table = document.querySelector(".admin-table");
    const noTxnsMessage = document.getElementById("noTxnsMessage");
    document.getElementById("txnCount").textContent = `${filteredTxns.length} of ${demoTransactions.length} transactions`;

    if (filteredTxns.length === 0) {
      tbody.innerHTML = "";
      table.classList.add("hidden");
      noTxnsMessage.classList.remove("hidden");
      return;
    }

    table.classList.remove("hidden");
    noTxnsMessage.classList.add("hidden");

    tbody.innerHTML = filteredTxns
      .map(
        (txn) => `
        <tr>
          <td class="font-mono text-xs font-semibold text-slate-800">${txn.id}</td>
          <td>${txn.user}</td>
          <td class="font-semibold text-slate-800">৳ ${txn.amount.toLocaleString("en-US")}</td>
          <td class="text-slate-500">${txn.method}</td>
          <td><span class="admin-badge ${statusStyles[txn.status]}">${txn.status}</span></td>
          <td class="text-slate-500">${txn.date}</td>
          <td>
            <div class="flex items-center justify-end">
              <button type="button" class="admin-action-btn view-txn-btn" data-txn-id="${txn.id}" aria-label="View transaction">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
          </td>
        </tr>`
      )
      .join("");

    tbody.querySelectorAll(".view-txn-btn").forEach((btn) => {
      btn.addEventListener("click", () => openTxnPanel(btn.getAttribute("data-txn-id")));
    });
  }

  // <input type="date"> gives "YYYY-MM-DD". Passing that string straight to
  // `new Date(...)` parses it as UTC midnight, while parseDemoDate() above
  // builds transaction dates at LOCAL midnight — in timezones ahead of UTC
  // (e.g. Bangladesh, UTC+6) that mismatch silently excludes same-day
  // transactions from the "from" bound. Parsing the parts manually keeps
  // both sides in local time so the comparison is apples-to-apples.
  function parseDateInputValue(value) {
    if (!value) return null;
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function applyFilters() {
    const query = document.getElementById("txnSearch").value.trim().toLowerCase();
    const method = document.getElementById("txnMethodFilter").value;
    const status = document.getElementById("txnStatusFilter").value;
    const dateFrom = parseDateInputValue(document.getElementById("txnDateFrom").value);
    const dateTo = parseDateInputValue(document.getElementById("txnDateTo").value);

    filteredTxns = demoTransactions.filter((txn) => {
      const matchesQuery =
        !query ||
        txn.id.toLowerCase().includes(query) ||
        txn.user.toLowerCase().includes(query);
      const matchesMethod = !method || txn.method === method;
      const matchesStatus = !status || txn.status === status;

      let matchesDate = true;
      if (dateFrom || dateTo) {
        const txnDate = parseDemoDate(txn.date);
        if (dateFrom && txnDate < dateFrom) matchesDate = false;
        if (dateTo && txnDate > dateTo) matchesDate = false;
      }

      return matchesQuery && matchesMethod && matchesStatus && matchesDate;
    });

    renderTxns();
  }

  const panel = document.getElementById("txnPanel");
  const panelBackdrop = document.getElementById("txnPanelBackdrop");

  function openTxnPanel(txnId) {
    const txn = demoTransactions.find((t) => t.id === txnId);
    if (!txn) return;

    document.getElementById("txnPanelContent").innerHTML = `
      <div class="flex items-start justify-between">
        <div>
          <p class="text-xs text-slate-500 uppercase font-semibold">Transaction ID</p>
          <p class="font-mono font-bold text-brand-red text-base">${txn.id}</p>
        </div>
        <span class="admin-badge ${statusStyles[txn.status]}">${txn.status}</span>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">User</p>
        <p class="text-slate-700">${txn.user}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Amount</p>
        <p class="font-display font-bold text-brand-red text-lg">৳ ${txn.amount.toLocaleString("en-US")}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Payment Method</p>
        <p class="text-slate-700">${txn.method}</p>
      </div>

      <div class="border-t border-slate-100 pt-4">
        <p class="text-xs text-slate-500 uppercase font-semibold mb-1">Date</p>
        <p class="text-slate-700">${txn.date}</p>
      </div>`;

    panelBackdrop.classList.remove("hidden");
    requestAnimationFrame(() => {
      panelBackdrop.classList.add("is-open");
      panel.classList.add("is-open");
    });
    panelBackdrop.setAttribute("aria-hidden", "false");
    panel.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeTxnPanel() {
    panelBackdrop.classList.remove("is-open");
    panel.classList.remove("is-open");
    panelBackdrop.setAttribute("aria-hidden", "true");
    panel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => panelBackdrop.classList.add("hidden"), 300);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("txnSearch").addEventListener("input", applyFilters);
    document.getElementById("txnMethodFilter").addEventListener("change", applyFilters);
    document.getElementById("txnStatusFilter").addEventListener("change", applyFilters);
    document.getElementById("txnDateFrom").addEventListener("change", applyFilters);
    document.getElementById("txnDateTo").addEventListener("change", applyFilters);

    document.getElementById("txnClearFiltersBtn").addEventListener("click", () => {
      document.getElementById("txnSearch").value = "";
      document.getElementById("txnMethodFilter").value = "";
      document.getElementById("txnStatusFilter").value = "";
      document.getElementById("txnDateFrom").value = "";
      document.getElementById("txnDateTo").value = "";
      applyFilters();
    });

    document.getElementById("closeTxnPanel").addEventListener("click", closeTxnPanel);
    document.getElementById("txnPanelCloseBtn").addEventListener("click", closeTxnPanel);
    panelBackdrop.addEventListener("click", closeTxnPanel);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeTxnPanel();
    });

    renderStats();
    renderTxns();
  });
})();

/* =========================================================================
   Manage Codes / Vouchers page — demo data + rendering
   Guarded: only runs if #codesTableBody exists (codes.html only).
   ========================================================================= */
(() => {
  "use strict";

  // Page guard — bail out immediately on any page that isn't Manage Codes.
  if (!document.getElementById("codesTableBody")) return;

  const demoCodes = [
    { id: "C1001", serial: 1, code: "AT7X-K92M-QP4L", price: 100, status: "used", assignedUser: "Rafiul Islam" },
    { id: "C1002", serial: 2, code: "AT7X-B31N-VD8R", price: 100, status: "unused", assignedUser: null },
    { id: "C1003", serial: 3, code: "AT7X-J45T-ZC2W", price: 200, status: "unused", assignedUser: null },
    { id: "C1004", serial: 4, code: "AT7X-M88P-XL5Y", price: 200, status: "used", assignedUser: "Sumaiya Akter" },
    { id: "C1005", serial: 5, code: "AT7X-D19S-HN3K", price: 50, status: "unused", assignedUser: null },
    { id: "C1006", serial: 6, code: "AT7X-R64F-TB9J", price: 50, status: "used", assignedUser: "Tanvir Ahmed" },
    { id: "C1007", serial: 7, code: "AT7X-W27G-YQ6M", price: 500, status: "unused", assignedUser: null },
    { id: "C1008", serial: 8, code: "AT7X-N53C-LP1V", price: 100, status: "unused", assignedUser: null },
    { id: "C1009", serial: 9, code: "AT7X-E76H-JD4X", price: 300, status: "used", assignedUser: "Nusrat Jahan" },
    { id: "C1010", serial: 10, code: "AT7X-U82Q-WK7Z", price: 100, status: "unused", assignedUser: null },
  ];

  let filteredCodes = [...demoCodes];
  let nextSerial = demoCodes.length + 1;

  const statusStyles = {
    unused: "bg-emerald-50 text-emerald-600",
    used: "bg-slate-100 text-slate-500",
  };

  // Random human-friendly voucher code, e.g. "AT7X-2K9M-QP4L".
  function generateCodeString() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const randomBlock = () =>
      Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    return `AT7X-${randomBlock()}-${randomBlock()}`;
  }

  function renderStats() {
    const total = demoCodes.length;
    const used = demoCodes.filter((c) => c.status === "used").length;
    const unused = demoCodes.filter((c) => c.status === "unused").length;
    const unusedValue = demoCodes.filter((c) => c.status === "unused").reduce((sum, c) => sum + c.price, 0);

    document.getElementById("statTotalCodes").textContent = total.toLocaleString("en-US");
    document.getElementById("statUsedCodes").textContent = used.toLocaleString("en-US");
    document.getElementById("statUnusedCodes").textContent = unused.toLocaleString("en-US");
    document.getElementById("statUnusedValue").textContent = `৳ ${unusedValue.toLocaleString("en-US")}`;
  }

  function renderCodes() {
    const tbody = document.getElementById("codesTableBody");
    const table = document.querySelector(".admin-table");
    const noCodesMessage = document.getElementById("noCodesMessage");
    document.getElementById("codeCount").textContent = `${filteredCodes.length} of ${demoCodes.length} codes`;

    if (filteredCodes.length === 0) {
      tbody.innerHTML = "";
      table.classList.add("hidden");
      noCodesMessage.classList.remove("hidden");
      return;
    }

    table.classList.remove("hidden");
    noCodesMessage.classList.add("hidden");

    tbody.innerHTML = filteredCodes
      .map(
        (item) => `
        <tr>
          <td class="text-slate-500">#${item.serial}</td>
          <td class="font-mono text-xs font-semibold text-slate-800">${item.code}</td>
          <td class="font-semibold text-slate-800">৳ ${item.price.toLocaleString("en-US")}</td>
          <td><span class="admin-badge ${statusStyles[item.status]}">${item.status}</span></td>
          <td class="text-slate-500">${item.assignedUser || "—"}</td>
          <td>
            <div class="flex items-center justify-end gap-1.5">
              <button type="button" class="admin-action-btn copy-code-btn" data-code-id="${item.id}" aria-label="Copy code">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2" /><path stroke-linecap="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
              </button>
              <button type="button" class="admin-action-btn is-reject delete-code-btn" data-code-id="${item.id}" aria-label="Delete code">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" /></svg>
              </button>
            </div>
          </td>
        </tr>`
      )
      .join("");

    tbody.querySelectorAll(".copy-code-btn").forEach((btn) => {
      btn.addEventListener("click", () => copyCode(btn.getAttribute("data-code-id"), btn));
    });
    tbody.querySelectorAll(".delete-code-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = demoCodes.find((c) => c.id === btn.getAttribute("data-code-id"));
        openDeleteConfirm(item?.code, item?.id);
      });
    });
  }

  // Copies the code text and gives brief visual feedback on the button
  // itself — no toast system on this page, so this keeps it self-contained.
  function copyCode(codeId, btn) {
    const item = demoCodes.find((c) => c.id === codeId);
    if (!item) return;
    navigator.clipboard?.writeText(item.code).catch(() => {});
    const original = btn.innerHTML;
    btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="m5 12 5 5L20 7"/></svg>`;
    btn.classList.add("is-approve");
    setTimeout(() => {
      btn.innerHTML = original;
      btn.classList.remove("is-approve");
    }, 1200);
  }

  function applyFilters() {
    const query = document.getElementById("codeSearch").value.trim().toLowerCase();
    const status = document.getElementById("codeStatusFilter").value;

    filteredCodes = demoCodes.filter((item) => {
      const matchesQuery =
        !query ||
        item.code.toLowerCase().includes(query) ||
        String(item.serial).includes(query) ||
        (item.assignedUser || "").toLowerCase().includes(query);
      const matchesStatus = !status || item.status === status;
      return matchesQuery && matchesStatus;
    });

    renderCodes();
  }

  /* ---------------------------------------------------------------------
      Generate New Code modal — creates real (demo, in-memory) entries so
      the list actually grows. Swap for a real API call later.
      --------------------------------------------------------------------- */
  const generateModal = document.getElementById("generateCodeModal");
  const generateForm = document.getElementById("generateCodeForm");

  function openGenerateModal() {
    document.getElementById("generateCodePrice").value = "";
    document.getElementById("generateCodeQty").value = "1";
    generateModal.classList.remove("hidden");
  }

  function closeGenerateModal() {
    generateModal.classList.add("hidden");
    generateForm.reset();
  }

  const deleteConfirmModal = document.getElementById("deleteConfirmModal");
  let pendingDeleteId = null;

  function openDeleteConfirm(codeLabel, codeId) {
    pendingDeleteId = codeId || null;
    document.getElementById("deleteConfirmText").textContent = `"${codeLabel || "this code"}" কোডটি ডিলিট করতে চান?`;
    deleteConfirmModal.classList.remove("hidden");
  }

  function closeDeleteConfirm() {
    deleteConfirmModal.classList.add("hidden");
    pendingDeleteId = null;
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("codeSearch").addEventListener("input", applyFilters);
    document.getElementById("codeStatusFilter").addEventListener("change", applyFilters);

    document.getElementById("generateCodeBtn").addEventListener("click", openGenerateModal);
    document.getElementById("closeGenerateCodeModal").addEventListener("click", closeGenerateModal);
    document.getElementById("cancelGenerateCodeBtn").addEventListener("click", closeGenerateModal);
    generateModal.addEventListener("click", (e) => { if (e.target === generateModal) closeGenerateModal(); });

    generateForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const price = Number(document.getElementById("generateCodePrice").value) || 0;
      const qty = Math.max(1, Math.min(50, Number(document.getElementById("generateCodeQty").value) || 1));

      for (let i = 0; i < qty; i++) {
        demoCodes.push({
          id: `C${1000 + demoCodes.length + 1}`,
          serial: nextSerial++,
          code: generateCodeString(),
          price,
          status: "unused",
          assignedUser: null,
        });
      }

      console.info("[demo] Generated code(s) (no backend wired yet)", { price, qty });
      closeGenerateModal();
      applyFilters();
      renderStats();
    });

    document.getElementById("cancelDeleteBtn").addEventListener("click", closeDeleteConfirm);
    document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
      if (pendingDeleteId) {
        const index = demoCodes.findIndex((c) => c.id === pendingDeleteId);
        if (index !== -1) demoCodes.splice(index, 1);
      }
      closeDeleteConfirm();
      applyFilters();
      renderStats();
    });
    deleteConfirmModal.addEventListener("click", (e) => { if (e.target === deleteConfirmModal) closeDeleteConfirm(); });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeGenerateModal();
      closeDeleteConfirm();
    });

    renderStats();
    renderCodes();
  });
})();

/* =========================================================================
   Notice Management page — demo data + rendering
   Guarded: only runs if #noticesList exists (notices.html only).
   ========================================================================= */
(() => {
  "use strict";

  // Page guard — bail out immediately on any page that isn't Notice Management.
  if (!document.getElementById("noticesList")) return;

  let demoNotices = [
    { id: "N1001", message: "ঈদ উপলক্ষে সকল ডায়মন্ড প্যাকেজে ১০% ছাড়! অফার সীমিত সময়ের জন্য।", type: "promo", active: true, created: "01-05-2026" },
    { id: "N1002", message: "আগামীকাল রাত ১২টা থেকে ২টা পর্যন্ত সার্ভার মেইনটেন্যান্সের জন্য টপআপ সাময়িকভাবে বন্ধ থাকবে।", type: "warning", active: true, created: "05-05-2026" },
    { id: "N1003", message: "নতুন পেমেন্ট মেথড হিসেবে Nagad যুক্ত হয়েছে — এখনই ব্যবহার করুন।", type: "info", active: false, created: "12-04-2026" },
  ];

  const typeStyles = {
    info: "bg-cyan-50 text-cyan-600",
    promo: "bg-red-50 text-brand-red",
    warning: "bg-amber-50 text-amber-600",
  };

  const typeLabels = { info: "Info", promo: "Promo", warning: "Warning" };

  // "created" is stored as "DD-MM-YYYY" (matches the rest of the admin
  // panel's date convention). Parsed for comparison, not display.
  function parseNoticeDate(dateStr) {
    const [day, month, year] = dateStr.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  /* ---------------------------------------------------------------------
      Render: homepage banner preview — shows whichever active notice was
      created most recently, matching how a single red banner slot works
      on the storefront. Picked by comparing parsed dates rather than by
      array position, so it stays correct regardless of the order notices
      were added or edited in.
      --------------------------------------------------------------------- */
  function renderPreview() {
    const preview = document.getElementById("noticePreview");
    const previewText = document.getElementById("noticePreviewText");
    const emptyState = document.getElementById("noticePreviewEmpty");
    const activeNotices = demoNotices.filter((n) => n.active);
    const mostRecentActive = activeNotices.length
      ? activeNotices.reduce((latest, n) => (parseNoticeDate(n.created) > parseNoticeDate(latest.created) ? n : latest))
      : null;

    if (mostRecentActive) {
      previewText.textContent = mostRecentActive.message;
      preview.classList.remove("hidden");
      emptyState.classList.add("hidden");
    } else {
      preview.classList.add("hidden");
      emptyState.classList.remove("hidden");
    }
  }

  /* ---------------------------------------------------------------------
      Render: notices list
      --------------------------------------------------------------------- */
  function renderNotices() {
    const list = document.getElementById("noticesList");
    const noNoticesMessage = document.getElementById("noNoticesMessage");
    document.getElementById("noticeCount").textContent = `${demoNotices.length} notice${demoNotices.length === 1 ? "" : "s"}`;

    if (demoNotices.length === 0) {
      list.innerHTML = "";
      noNoticesMessage.classList.remove("hidden");
      renderPreview();
      return;
    }

    noNoticesMessage.classList.add("hidden");

    list.innerHTML = demoNotices
      .map(
        (notice) => `
        <div class="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4">
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
              <span class="admin-badge ${typeStyles[notice.type]}">${typeLabels[notice.type]}</span>
              <span class="text-xs text-slate-400">${notice.created}</span>
            </div>
            <p class="text-sm text-slate-700 truncate">${notice.message}</p>
          </div>
          <div class="flex items-center gap-3 shrink-0">
            <label class="admin-switch" title="${notice.active ? "Active" : "Inactive"}">
              <input type="checkbox" class="toggle-active-input" data-notice-id="${notice.id}" ${notice.active ? "checked" : ""} />
              <span class="admin-switch-track"></span>
            </label>
            <button type="button" class="admin-action-btn edit-notice-btn" data-notice-id="${notice.id}" aria-label="Edit notice">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" /></svg>
            </button>
            <button type="button" class="admin-action-btn is-reject delete-notice-btn" data-notice-id="${notice.id}" aria-label="Delete notice">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" /></svg>
            </button>
          </div>
        </div>`
      )
      .join("");

    list.querySelectorAll(".toggle-active-input").forEach((input) => {
      input.addEventListener("change", () => {
        const notice = demoNotices.find((n) => n.id === input.getAttribute("data-notice-id"));
        if (!notice) return;
        notice.active = input.checked;
        renderPreview();
      });
    });
    list.querySelectorAll(".edit-notice-btn").forEach((btn) => {
      btn.addEventListener("click", () => openNoticeModal(btn.getAttribute("data-notice-id")));
    });
    list.querySelectorAll(".delete-notice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const notice = demoNotices.find((n) => n.id === btn.getAttribute("data-notice-id"));
        openDeleteConfirm(notice);
      });
    });

    renderPreview();
  }

  /* ---------------------------------------------------------------------
      Add / Edit Notice modal
      --------------------------------------------------------------------- */
  const noticeModal = document.getElementById("noticeModal");
  const noticeForm = document.getElementById("noticeForm");

  function openNoticeModal(noticeId) {
    const notice = demoNotices.find((n) => n.id === noticeId);
    document.getElementById("noticeModalTitle").textContent = notice ? "Edit Notice" : "Add Notice";
    document.getElementById("noticeMessageInput").value = notice?.message || "";
    document.getElementById("noticeActiveInput").checked = notice ? notice.active : true;

    const typeToSelect = notice?.type || "promo";
    noticeForm.querySelectorAll('input[name="noticeType"]').forEach((radio) => {
      radio.checked = radio.value === typeToSelect;
    });

    noticeForm.dataset.editingId = noticeId || "";
    noticeModal.classList.remove("hidden");
  }

  function closeNoticeModal() {
    noticeModal.classList.add("hidden");
    noticeForm.reset();
  }

  /* ---------------------------------------------------------------------
      Delete confirm modal
      --------------------------------------------------------------------- */
  const deleteConfirmModal = document.getElementById("deleteConfirmModal");
  let pendingDeleteId = null;

  function openDeleteConfirm(notice) {
    pendingDeleteId = notice?.id || null;
    const preview = notice?.message ? `"${notice.message.slice(0, 40)}${notice.message.length > 40 ? "…" : ""}"` : "this notice";
    document.getElementById("deleteConfirmText").textContent = `${preview} নোটিশটি ডিলিট করতে চান?`;
    deleteConfirmModal.classList.remove("hidden");
  }

  function closeDeleteConfirm() {
    deleteConfirmModal.classList.add("hidden");
    pendingDeleteId = null;
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("addNoticeBtn").addEventListener("click", () => openNoticeModal(null));
    document.getElementById("closeNoticeModal").addEventListener("click", closeNoticeModal);
    document.getElementById("cancelNoticeBtn").addEventListener("click", closeNoticeModal);
    noticeModal.addEventListener("click", (e) => { if (e.target === noticeModal) closeNoticeModal(); });

    noticeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = document.getElementById("noticeMessageInput").value.trim();
      if (!message) return;

      const type = noticeForm.querySelector('input[name="noticeType"]:checked')?.value || "promo";
      const active = document.getElementById("noticeActiveInput").checked;
      const editingId = noticeForm.dataset.editingId;

      if (editingId) {
        const notice = demoNotices.find((n) => n.id === editingId);
        if (notice) {
          notice.message = message;
          notice.type = type;
          notice.active = active;
        }
      } else {
        demoNotices.unshift({
          id: `N${1000 + demoNotices.length + 1}`,
          message,
          type,
          active,
          created: new Date().toLocaleDateString("en-GB").split("/").join("-"),
        });
      }

      console.info("[demo] Notice saved (no backend wired yet)", { editingId: editingId || "(new notice)", message, type, active });
      closeNoticeModal();
      renderNotices();
    });

    document.getElementById("cancelDeleteBtn").addEventListener("click", closeDeleteConfirm);
    document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
      if (pendingDeleteId) {
        demoNotices = demoNotices.filter((n) => n.id !== pendingDeleteId);
      }
      closeDeleteConfirm();
      renderNotices();
    });
    deleteConfirmModal.addEventListener("click", (e) => { if (e.target === deleteConfirmModal) closeDeleteConfirm(); });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeNoticeModal();
      closeDeleteConfirm();
    });

    renderNotices();
  });
})();

/* =========================================================================
   Admin Settings page — demo data + rendering
   Guarded: only runs if #settingsForm exists (settings.html only).
   ========================================================================= */
(() => {
  "use strict";

  // Page guard — bail out immediately on any page that isn't Settings.
  if (!document.getElementById("settingsForm")) return;

  const demoGateways = [
    {
      id: "wallet-pay",
      name: "Wallet Pay",
      description: "Alif Topup wallet balance দিয়ে সরাসরি পেমেন্ট",
      enabled: true,
    },
    {
      id: "instant-pay",
      name: "Instant Pay",
      description: "bKash/Nagad instant checkout, তাৎক্ষণিক পেমেন্ট",
      enabled: true,
    },
    {
      id: "bkash",
      name: "bKash Personal",
      description: "Personal bKash নাম্বারে সরাসরি Send Money",
      enabled: true,
    },
    {
      id: "nagad",
      name: "Nagad Personal",
      description: "Personal Nagad নাম্বারে সরাসরি Send Money",
      enabled: false,
    },
  ];

  /* ---------------------------------------------------------------------
      Render: payment gateway toggle list
      --------------------------------------------------------------------- */
  function renderGateways() {
    const list = document.getElementById("gatewaysList");
    list.innerHTML = demoGateways
      .map(
        (gateway) => `
        <div class="flex items-center justify-between gap-3 py-3.5">
          <div class="min-w-0">
            <p class="font-semibold text-slate-800">${gateway.name}</p>
            <p class="text-xs text-slate-400 mt-0.5">${gateway.description}</p>
          </div>
          <label class="admin-switch" title="${gateway.enabled ? "Enabled — click to disable" : "Disabled — click to enable"}">
            <input type="checkbox" class="toggle-gateway-input" data-gateway-id="${gateway.id}" ${gateway.enabled ? "checked" : ""} />
            <span class="admin-switch-track"></span>
          </label>
        </div>`
      )
      .join("");

    // Toggles act immediately on the in-memory list (same pattern as the
    // package visibility switch on products.html) — no separate save step
    // needed for this part; the form's Save Changes button below is what
    // would eventually persist everything together to a real backend.
    list.querySelectorAll(".toggle-gateway-input").forEach((input) => {
      input.addEventListener("change", () => {
        const gateway = demoGateways.find((g) => g.id === input.getAttribute("data-gateway-id"));
        if (!gateway) return;
        gateway.enabled = input.checked;
      });
    });
  }

  /* ---------------------------------------------------------------------
      Logo upload preview — same FileReader pattern used for category
      images on products.html. No file is actually uploaded anywhere; it's
      only held in memory as a data URL for the live preview.
      --------------------------------------------------------------------- */
  function initLogoUpload() {
    const logoInput = document.getElementById("siteLogoInput");
    const logoPreview = document.getElementById("siteLogoPreview");

    logoInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        logoPreview.src = loadEvent.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ---------------------------------------------------------------------
      Save Changes — demo only. Logs the full settings payload and shows a
      dismissing success banner. Swap for a real API call later.
      --------------------------------------------------------------------- */
  function initSettingsForm() {
    const form = document.getElementById("settingsForm");
    const savedBanner = document.getElementById("settingsSavedBanner");
    let bannerTimeout = null;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      console.info("[demo] Settings saved (no backend wired yet)", {
        siteName: document.getElementById("siteNameInput").value,
        tagline: document.getElementById("siteTaglineInput").value,
        supportPhone: document.getElementById("supportPhoneInput").value,
        supportWhatsapp: document.getElementById("supportWhatsappInput").value,
        supportEmail: document.getElementById("supportEmailInput").value,
        supportFacebook: document.getElementById("supportFacebookInput").value,
        gateways: demoGateways.map(({ id, enabled }) => ({ id, enabled })),
      });

      savedBanner.classList.remove("hidden");
      savedBanner.classList.add("flex");
      clearTimeout(bannerTimeout);
      bannerTimeout = setTimeout(() => {
        savedBanner.classList.add("hidden");
        savedBanner.classList.remove("flex");
      }, 3000);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderGateways();
    initLogoUpload();
    initSettingsForm();
  });
})();