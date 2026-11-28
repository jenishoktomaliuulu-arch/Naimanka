let activeCategory = "Все";
const selectedServiceIds = new Set(["manicure"]);
const queueItems = [...INITIAL_QUEUE];

function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸";
}

function waLink(text) {
  return `https://wa.me/${STUDIO_DATA.waNumber}?text=${encodeURIComponent(text)}`;
}

function initLinks() {
  const quickText = `Здравствуйте! Хочу записаться в студию ${STUDIO_DATA.name}.`;
  document.getElementById("heroWaQuick").href = waLink(quickText);
  document.getElementById("footerWaBtn").href = waLink(quickText);
}

function renderTabsAndServices() {
  const tabsEl = document.getElementById("categoryTabs");
  const gridEl = document.getElementById("servicesGrid");

  tabsEl.innerHTML = CATEGORIES.map(
    (cat) => `<button class="tab-btn ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>`
  ).join("");

  tabsEl.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderTabsAndServices();
    });
  });

  const filtered =
    activeCategory === "Все"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  gridEl.innerHTML = filtered
    .map(
      (s) => `
      <article class="service-card">
        <div>
          <div class="service-tag">${s.category} · ${s.duration} мин</div>
          <h3 class="service-title">${s.title}</h3>
          <p class="service-desc">${s.desc}</p>
        </div>
        <div class="service-foot">
          <span class="service-price">${formatPrice(s.price)}</span>
          <button class="pick-btn" data-pick="${s.id}">+ В калькулятор</button>
        </div>
      </article>
    `
    )
    .join("");

  gridEl.querySelectorAll("[data-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedServiceIds.add(btn.dataset.pick);
      syncCalculatorCheckboxes();
      recalculate();
      document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderSpecialists() {
  const grid = document.getElementById("specialistsGrid");
  grid.innerHTML = SPECIALISTS.map(
    (m) => `
    <article class="specialist-card">
      <div class="spec-top">
        <div class="spec-avatar">${m.initial}</div>
        <div>
          <div class="spec-name">${m.name}</div>
          <div class="spec-role">${m.role}</div>
        </div>
      </div>

      <p class="spec-bio">${m.bio}</p>

      <div class="load-pill">
        <span>Сейчас клиентов у мастера:</span>
        <strong>${m.currentClients} чел.</strong>
      </div>

      <table class="schedule-table">
        <thead>
          <tr>
            <th>День</th>
            <th>Приход / смена</th>
            <th>Клиенты сейчас</th>
          </tr>
        </thead>
        <tbody>
          ${m.schedule
            .map(
              (row) => `
            <tr>
              <td><strong>${row.day}</strong></td>
              <td>${row.arrival}</td>
              <td>
                <span class="status-badge ${row.active ? "status-active" : "status-wait"}">
                  ${row.clientsNow}
                </span>
              </td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </article>
  `
  ).join("");
}

function initCalculatorControls() {
  const masterSelect = document.getElementById("calcMasterSelect");
  const queueMasterInput = document.getElementById("queueMasterInput");
  const queueServiceInput = document.getElementById("queueServiceInput");
  const checklist = document.getElementById("calcChecklist");

  const masterOptions = SPECIALISTS.map(
    (m) => `<option value="${m.name}">${m.name} (${m.role})</option>`
  ).join("");
  masterSelect.innerHTML = masterOptions;
  queueMasterInput.innerHTML = masterOptions;

  queueServiceInput.innerHTML = SERVICES.map(
    (s) => `<option value="${s.title}">${s.title} — ${formatPrice(s.price)}</option>`
  ).join("");

  checklist.innerHTML = SERVICES.map(
    (s) => `
    <label class="check-item">
      <span>
        <input type="checkbox" value="${s.id}" ${selectedServiceIds.has(s.id) ? "checked" : ""} />
        <strong>${s.title}</strong>
      </span>
      <span>${formatPrice(s.price)}</span>
    </label>
  `
  ).join("");

  checklist.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) selectedServiceIds.add(cb.value);
      else selectedServiceIds.delete(cb.value);
      recalculate();
    });
  });

  masterSelect.addEventListener("change", recalculate);
  document.getElementById("optDesign").addEventListener("change", recalculate);
  document.getElementById("optRemove").addEventListener("change", recalculate);
  document.getElementById("optFirstVisit").addEventListener("change", recalculate);
}

function syncCalculatorCheckboxes() {
  document.querySelectorAll("#calcChecklist input[type='checkbox']").forEach((cb) => {
    cb.checked = selectedServiceIds.has(cb.value);
  });
}

function recalculate() {
  const receiptItems = document.getElementById("receiptItems");
  const masterName = document.getElementById("calcMasterSelect").value;
  const hasDesign = document.getElementById("optDesign").checked;
  const hasRemove = document.getElementById("optRemove").checked;
  const hasFirstDiscount = document.getElementById("optFirstVisit").checked;

  let subtotal = 0;
  let totalMinutes = 0;
  const linesHtml = [];

  selectedServiceIds.forEach((id) => {
    const srv = SERVICES.find((s) => s.id === id);
    if (srv) {
      subtotal += srv.price;
      totalMinutes += srv.duration;
      linesHtml.push(
        `<div class="receipt-line"><span>${srv.title}</span><strong>${formatPrice(srv.price)}</strong></div>`
      );
    }
  });

  if (hasDesign) {
    subtotal += 1500;
    totalMinutes += 15;
    linesHtml.push(`<div class="receipt-line"><span>Сложный дизайн / укрепление</span><strong>1 500 ₸</strong></div>`);
  }

  if (hasRemove) {
    subtotal += 1000;
    totalMinutes += 15;
    linesHtml.push(`<div class="receipt-line"><span>Снятие старого покрытия</span><strong>1 000 ₸</strong></div>`);
  }

  const discount = hasFirstDiscount ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  receiptItems.innerHTML =
    linesHtml.length > 0
      ? linesHtml.join("")
      : `<p class="muted-text">Выберите хотя бы одну услугу слева</p>`;

  document.getElementById("recMaster").textContent = masterName;
  document.getElementById("recDuration").textContent = `${totalMinutes} мин`;
  document.getElementById("recDiscount").textContent = discount > 0 ? `-${formatPrice(discount)}` : "0 ₸";
  document.getElementById("recTotal").textContent = formatPrice(finalTotal);

  return { masterName, totalMinutes, discount, finalTotal };
}

function renderQueue() {
  const listEl = document.getElementById("queueList");
  document.getElementById("heroQueueCount").textContent = `${queueItems.length} чел.`;

  listEl.innerHTML = queueItems
    .map(
      (q) => `
      <div class="queue-row">
        <div>
          <span class="ticket-num">${q.ticket}</span> · <strong>${q.client}</strong>
        </div>
        <div>
          <div>${q.master}</div>
          <div class="muted-text">${q.service}</div>
        </div>
        <div>
          <span class="status-badge ${q.type === "active" ? "status-active" : "status-wait"}">
            ${q.status}
          </span>
        </div>
      </div>
    `
    )
    .join("");
}

document.getElementById("joinQueueBtn").addEventListener("click", () => {
  const nameInput = document.getElementById("queueNameInput");
  const clientName = nameInput.value.trim() || "Гость (онлайн)";
  const master = document.getElementById("queueMasterInput").value;
  const service = document.getElementById("queueServiceInput").value;
  const nextNumber = 104 + queueItems.length;

  queueItems.push({
    ticket: `№ ${nextNumber}`,
    client: clientName,
    master,
    service,
    status: "В очереди (онлайн)",
    type: "wait"
  });

  nameInput.value = "";
  renderQueue();

  const msg = `Здравствуйте! Занял(а) место в живой очереди *${STUDIO_DATA.name}*:\nТалон: № ${nextNumber}\nИмя: ${clientName}\nМастер: ${master}\nУслуга: ${service}`;
  window.open(waLink(msg), "_blank", "noopener");
});

document.getElementById("sendCalcWaBtn").addEventListener("click", () => {
  if (selectedServiceIds.size === 0) {
    alert("Выберите хотя бы одну услугу в калькуляторе.");
    return;
  }

  const calc = recalculate();
  const clientName = document.getElementById("calcClientName").value.trim() || "Не указано";
  const visitTime = document.getElementById("calcVisitTime").value.trim() || "Ближайшее свободное";

  const pickedNames = Array.from(selectedServiceIds)
    .map((id) => SERVICES.find((s) => s.id === id)?.title)
    .filter(Boolean)
    .map((t) => `• ${t}`);

  const msg = [
    `Здравствуйте! Расчёт записи в *${STUDIO_DATA.name}*:`,
    "",
    ...pickedNames,
    "",
    `Мастер: ${calc.masterName}`,
    `Длительность: ~${calc.totalMinutes} мин`,
    `Итого: *${formatPrice(calc.finalTotal)}*`,
    `Имя: ${clientName}`,
    `Время: ${visitTime}`
  ].join("\n");

  window.open(waLink(msg), "_blank", "noopener");
});

initLinks();
renderTabsAndServices();
renderSpecialists();
initCalculatorControls();
recalculate();
renderQueue();