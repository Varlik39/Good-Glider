const STORAGE_KEY = "planner_pwa_v1";

const ACCENT_COLORS = [
  "#6366f1",
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#ec4899",
  "#8b5cf6"
];

const DEFAULT_CATEGORIES = [
  { id: "cat_school", name: "Учёба / Занятия", icon: "📚", color: "#6366f1" },
  { id: "cat_sport", name: "Тренировки", icon: "💪", color: "#10b981" },
  { id: "cat_visits", name: "Визиты / Врачи", icon: "🩺", color: "#ef4444" },
  { id: "cat_home", name: "Дом / Личное", icon: "🏠", color: "#f59e0b" }
];

const DEFAULT_PROFILES = [
  { id: "prof_main", name: "Моё" },
  { id: "prof_family", name: "Семья / Мама" }
];

function createDefaultState() {
  return {
    activeProfileId: "prof_main",
    activeView: "day",
    selectedDate: formatDateISO(new Date()),
    selectedCategoryId: "all",
    profiles: [...DEFAULT_PROFILES],
    categories: [...DEFAULT_CATEGORIES],
    events: [],
    completions: {},
    settings: {
      theme: "auto",
      fontSize: "medium",
      accent: "#6366f1",
      startHour: 7,
      endHour: 22,
      stepMin: 60
    }
  };
}

let state = loadState();
let touchStartX = 0;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    return {
      ...def,
      ...parsed,
      settings: { ...def.settings, ...(parsed.settings || {}) },
      profiles: Array.isArray(parsed.profiles) && parsed.profiles.length ? parsed.profiles : def.profiles,
      categories: Array.isArray(parsed.categories) ? parsed.categories : def.categories,
      events: Array.isArray(parsed.events) ? parsed.events : [],
      completions: parsed.completions && typeof parsed.completions === "object" ? parsed.completions : {}
    };
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseDateISO(isoStr) {
  const [y, m, d] = isoStr.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function addDaysISO(isoStr, deltaDays) {
  const dt = parseDateISO(isoStr);
  dt.setDate(dt.getDate() + deltaDays);
  return formatDateISO(dt);
}

function getMondayISO(isoStr) {
  const dt = parseDateISO(isoStr);
  const day = dt.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  dt.setDate(dt.getDate() + diff);
  return formatDateISO(dt);
}

function diffDays(startISO, targetISO) {
  const a = parseDateISO(startISO);
  const b = parseDateISO(targetISO);
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / 86400000);
}

function formatHumanDate(isoStr) {
  const dt = parseDateISO(isoStr);
  return dt.toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
}

function uid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function applyAppearance() {
  const html = document.documentElement;
  html.setAttribute("data-theme", state.settings.theme);
  html.setAttribute("data-font-size", state.settings.fontSize);
  document.documentElement.style.setProperty("--accent", state.settings.accent);
  document.documentElement.style.setProperty("--accent-soft", hexToRgba(state.settings.accent, 0.15));
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", state.settings.accent);
}

function hexToRgba(hex, alpha) {
  const clean = (hex || "#6366f1").replace("#", "");
  if (clean.length !== 6) return `rgba(99, 102, 241, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getCategoryById(catId) {
  return state.categories.find((c) => c.id === catId) || {
    id: "default",
    name: "Без категории",
    icon: "•",
    color: state.settings.accent
  };
}

function getProfileById(profId) {
  return state.profiles.find((p) => p.id === profId) || state.profiles[0];
}

function eventOccursOnDate(ev, dateISO) {
  if (!ev || ev.repeatType === "unscheduled") return false;
  if (Array.isArray(ev.cancelledDates) && ev.cancelledDates.includes(dateISO)) return false;

  const startISO = ev.startDate || formatDateISO(new Date());
  if (dateISO < startISO) return false;

  if (ev.repeatType === "none") {
    return dateISO === startISO;
  }
  if (ev.repeatType === "weekly") {
    const dayOfWeek = parseDateISO(dateISO).getDay();
    const days = Array.isArray(ev.weekdays) ? ev.weekdays : [];
    return days.includes(dayOfWeek);
  }
  if (ev.repeatType === "interval") {
    const step = Math.max(1, Number(ev.intervalDays) || 1);
    const delta = diffDays(startISO, dateISO);
    return delta >= 0 && delta % step === 0;
  }
  if (ev.repeatType === "monthly") {
    const startDay = parseDateISO(startISO).getDate();
    const curDay = parseDateISO(dateISO).getDate();
    return startDay === curDay;
  }
  return false;
}

function getEventsForDate(dateISO) {
  return state.events
    .filter((ev) => ev.profileId === state.activeProfileId)
    .filter((ev) => eventOccursOnDate(ev, dateISO))
    .filter((ev) => state.selectedCategoryId === "all" || ev.categoryId === state.selectedCategoryId)
    .sort((a, b) => {
      if (a.allDay && !b.allDay) return -1;
      if (!a.allDay && b.allDay) return 1;
      return (a.startTime || "00:00").localeCompare(b.startTime || "00:00");
    });
}

function getInboxEvents() {
  return state.events
    .filter((ev) => ev.profileId === state.activeProfileId && ev.repeatType === "unscheduled")
    .filter((ev) => state.selectedCategoryId === "all" || ev.categoryId === state.selectedCategoryId);
}

function isCompleted(eventId, dateISO) {
  const key = `${eventId}__${dateISO || "inbox"}`;
  return Boolean(state.completions[key]);
}

function toggleCompleted(eventId, dateISO) {
  const key = `${eventId}__${dateISO || "inbox"}`;
  state.completions[key] = !state.completions[key];
  saveState();
  renderAll();
}

function renderProfiles() {
  const optionsHtml = state.profiles
    .map((p) => `<option value="${escapeHtml(p.id)}" ${p.id === state.activeProfileId ? "selected" : ""}>${escapeHtml(p.name)}</option>`)
    .join("");

  document.getElementById("profileSelect").innerHTML = optionsHtml;
  document.getElementById("profileSelectMobile").innerHTML = optionsHtml;
  document.getElementById("eventProfile").innerHTML = optionsHtml;
}

function renderCategoryFilter() {
  const bar = document.getElementById("categoryFilterBar");
  const allActive = state.selectedCategoryId === "all" ? "active" : "";
  let html = `<button type="button" class="cat-chip ${allActive}" data-cat="all">Все</button>`;
  for (const cat of state.categories) {
    const active = state.selectedCategoryId === cat.id ? "active" : "";
    html += `<button type="button" class="cat-chip ${active}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.icon)} ${escapeHtml(cat.name)}</button>`;
  }
  bar.innerHTML = html;

  bar.querySelectorAll(".cat-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedCategoryId = btn.dataset.cat;
      saveState();
      renderAll();
    });
  });
}

function renderEventCard(ev, occurrenceDateISO) {
  const cat = getCategoryById(ev.categoryId);
  const done = isCompleted(ev.id, occurrenceDateISO);
  const card = document.createElement("div");
  card.className = `event-card ${done ? "completed" : ""}`;
  card.style.setProperty("--event-color", cat.color || state.settings.accent);

  const timeLabel = ev.repeatType === "unscheduled"
    ? "Без даты"
    : ev.allDay
      ? "Весь день"
      : `${ev.startTime || ""}${ev.endTime ? ` – ${ev.endTime}` : ""}`;

  const checklistDone = (ev.checklist || []).filter((i) => i.done).length;
  const checklistTotal = (ev.checklist || []).length;
  const checklistBadge = checklistTotal > 0 ? `<span>☑ ${checklistDone}/${checklistTotal}</span>` : "";
  const locBadge = ev.location ? `<span>📍 ${escapeHtml(ev.location)}</span>` : "";

  card.innerHTML = `
    <button type="button" class="event-check-btn" aria-label="Отметить выполнение">${done ? "✓" : ""}</button>
    <div class="event-main">
      <div class="event-title-text">${escapeHtml(ev.title)}</div>
      <div class="event-meta">
        <span>${escapeHtml(cat.icon)} ${escapeHtml(cat.name)}</span>
        <span>🕒 ${escapeHtml(timeLabel)}</span>
        ${locBadge}
        ${checklistBadge}
      </div>
    </div>
  `;

  card.querySelector(".event-check-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleCompleted(ev.id, occurrenceDateISO);
  });

  card.addEventListener("click", () => {
    openEventModal(ev, occurrenceDateISO);
  });

  return card;
}

function renderDayView() {
  const dateISO = state.selectedDate;
  const todayISO = formatDateISO(new Date());
  document.getElementById("viewTitle").textContent = dateISO === todayISO ? "Сегодня" : formatHumanDate(dateISO);
  document.getElementById("viewSubtitle").textContent = dateISO === todayISO ? formatHumanDate(dateISO) : dateISO;

  const dayEvents = getEventsForDate(dateISO);
  const doneCount = dayEvents.filter((ev) => isCompleted(ev.id, dateISO)).length;
  const totalCount = dayEvents.length;
  document.getElementById("dayProgressText").textContent = `${doneCount} / ${totalCount}`;
  const pct = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);
  document.getElementById("dayProgressBar").style.width = `${pct}%`;

  const allDayEvents = dayEvents.filter((ev) => ev.allDay);
  const allDaySection = document.getElementById("allDayContainer");
  const allDayList = document.getElementById("allDayList");
  allDayList.innerHTML = "";
  if (allDayEvents.length > 0) {
    allDaySection.classList.remove("hidden");
    allDayEvents.forEach((ev) => allDayList.appendChild(renderEventCard(ev, dateISO)));
  } else {
    allDaySection.classList.add("hidden");
  }

  const timeline = document.getElementById("dayTimeline");
  timeline.innerHTML = "";

  const startH = Math.max(0, Math.min(23, Number(state.settings.startHour) || 7));
  const endH = Math.max(startH + 1, Math.min(24, Number(state.settings.endHour) || 22));
  const stepMin = Number(state.settings.stepMin) === 30 ? 30 : 60;

  const timedEvents = dayEvents.filter((ev) => !ev.allDay);
  const slots = [];

  for (let mins = startH * 60; mins < endH * 60; mins += stepMin) {
    const h = String(Math.floor(mins / 60)).padStart(2, "0");
    const m = String(mins % 60).padStart(2, "0");
    const slotStart = `${h}:${m}`;
    const slotEndTotal = mins + stepMin;
    const eh = String(Math.floor(slotEndTotal / 60)).padStart(2, "0");
    const em = String(slotEndTotal % 60).padStart(2, "0");
    const slotEnd = `${eh}:${em}`;
    slots.push({ label: slotStart, start: slotStart, end: slotEnd, events: [] });
  }

  const outsideEvents = [];

  for (const ev of timedEvents) {
    const evStart = ev.startTime || "00:00";
    const matchedSlot = slots.find((s) => evStart >= s.start && evStart < s.end);
    if (matchedSlot) {
      matchedSlot.events.push(ev);
    } else {
      outsideEvents.push(ev);
    }
  }

  if (outsideEvents.length > 0) {
    const extraWrap = document.createElement("div");
    extraWrap.className = "event-stack";
    extraWrap.style.marginBottom = "0.75rem";
    outsideEvents.forEach((ev) => extraWrap.appendChild(renderEventCard(ev, dateISO)));
    timeline.appendChild(extraWrap);
  }

  for (const slot of slots) {
    const row = document.createElement("div");
    row.className = "slot-row";
    row.innerHTML = `
      <div class="slot-time">${slot.label}</div>
      <div class="slot-content"></div>
    `;
    const contentEl = row.querySelector(".slot-content");
    contentEl.addEventListener("click", (e) => {
      if (e.target === contentEl) {
        openEventModal(null, dateISO, slot.label);
      }
    });
    slot.events.forEach((ev) => contentEl.appendChild(renderEventCard(ev, dateISO)));
    timeline.appendChild(row);
  }
}

function renderWeekView() {
  const mondayISO = getMondayISO(state.selectedDate);
  const sundayISO = addDaysISO(mondayISO, 6);
  const todayISO = formatDateISO(new Date());

  document.getElementById("viewTitle").textContent = "Неделя";
  document.getElementById("viewSubtitle").textContent = `${mondayISO} — ${sundayISO}`;

  const grid = document.getElementById("weekGrid");
  grid.innerHTML = "";

  for (let i = 0; i < 7; i++) {
    const dayISO = addDaysISO(mondayISO, i);
    const dayCard = document.createElement("div");
    dayCard.className = `week-day-card ${dayISO === todayISO ? "is-today" : ""}`;

    const dt = parseDateISO(dayISO);
    const label = dt.toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "short" });
    const evs = getEventsForDate(dayISO);

    dayCard.innerHTML = `
      <div class="week-day-header">
        <span>${escapeHtml(label)}</span>
        <button type="button" class="btn-link" data-add-day="${dayISO}">+ Дело</button>
      </div>
      <div class="event-stack"></div>
    `;

    dayCard.querySelector("[data-add-day]").addEventListener("click", () => {
      openEventModal(null, dayISO);
    });

    const stack = dayCard.querySelector(".event-stack");
    if (evs.length === 0) {
      stack.innerHTML = `<div class="empty-state">Свободно</div>`;
    } else {
      evs.forEach((ev) => stack.appendChild(renderEventCard(ev, dayISO)));
    }
    grid.appendChild(dayCard);
  }
}

function renderMonthView() {
  const base = parseDateISO(state.selectedDate);
  const year = base.getFullYear();
  const month = base.getMonth();
  const todayISO = formatDateISO(new Date());

  document.getElementById("viewTitle").textContent = base.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
  document.getElementById("viewSubtitle").textContent = `Выбрано: ${formatHumanDate(state.selectedDate)}`;

  const firstOfMonth = new Date(year, month, 1);
  const startDayOfWeek = firstOfMonth.getDay();
  const offset = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
  const gridStartISO = formatDateISO(new Date(year, month, 1 - offset));

  const grid = document.getElementById("monthGrid");
  grid.innerHTML = "";

  for (let i = 0; i < 42; i++) {
    const cellISO = addDaysISO(gridStartISO, i);
    const cellDate = parseDateISO(cellISO);
    const isCurrentMonth = cellDate.getMonth() === month;
    const isToday = cellISO === todayISO;
    const isSelected = cellISO === state.selectedDate;

    const evs = getEventsForDate(cellISO);
    const dotsHtml = evs.slice(0, 5).map((ev) => {
      const color = getCategoryById(ev.categoryId).color || state.settings.accent;
      return `<span class="month-dot" style="background:${color}"></span>`;
    }).join("");

    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = `month-cell ${!isCurrentMonth ? "other-month" : ""} ${isToday ? "is-today" : ""} ${isSelected ? "selected" : ""}`;
    cell.innerHTML = `<span>${cellDate.getDate()}</span><div class="month-dots">${dotsHtml}</div>`;
    cell.addEventListener("click", () => {
      state.selectedDate = cellISO;
      saveState();
      renderMonthView();
    });
    grid.appendChild(cell);
  }

  document.getElementById("monthSelectedDateLabel").textContent = `События: ${formatHumanDate(state.selectedDate)}`;
  const detailsList = document.getElementById("monthDayEvents");
  detailsList.innerHTML = "";
  const selectedEvs = getEventsForDate(state.selectedDate);
  if (selectedEvs.length === 0) {
    detailsList.innerHTML = `<div class="empty-state">На этот день событий нет</div>`;
  } else {
    selectedEvs.forEach((ev) => detailsList.appendChild(renderEventCard(ev, state.selectedDate)));
  }
}

function renderInboxView() {
  document.getElementById("viewTitle").textContent = "Задачи без даты";
  document.getElementById("viewSubtitle").textContent = "Список дел для разбора и планирования";

  const list = document.getElementById("inboxList");
  list.innerHTML = "";
  const items = getInboxEvents();
  if (items.length === 0) {
    list.innerHTML = `<div class="empty-state">Список задач пуст</div>`;
    return;
  }
  items.forEach((ev) => list.appendChild(renderEventCard(ev, "inbox")));
}

function renderSettingsView() {
  document.getElementById("viewTitle").textContent = "Настройки";
  document.getElementById("viewSubtitle").textContent = "Внешний вид, сетка времени, категории и данные";

  document.getElementById("settingTheme").value = state.settings.theme;
  document.getElementById("settingFontSize").value = state.settings.fontSize;
  document.getElementById("settingStartHour").value = state.settings.startHour;
  document.getElementById("settingEndHour").value = state.settings.endHour;
  document.getElementById("settingStepMin").value = String(state.settings.stepMin);

  const palette = document.getElementById("accentPalette");
  palette.innerHTML = ACCENT_COLORS.map((hex) => {
    const active = state.settings.accent.toLowerCase() === hex.toLowerCase() ? "active" : "";
    return `<button type="button" class="color-swatch ${active}" data-hex="${hex}" style="background:${hex}" aria-label="Цвет ${hex}"></button>`;
  }).join("");

  palette.querySelectorAll(".color-swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.settings.accent = btn.dataset.hex;
      saveState();
      applyAppearance();
      renderSettingsView();
      renderAll();
    });
  });

  const catList = document.getElementById("settingsCategoriesList");
  catList.innerHTML = state.categories.map((cat) => `
    <div class="manage-row">
      <span><strong style="color:${escapeHtml(cat.color)}">${escapeHtml(cat.icon)}</strong> ${escapeHtml(cat.name)}</span>
      <button type="button" class="btn-danger btn-sm" data-del-cat="${escapeHtml(cat.id)}">Удалить</button>
    </div>
  `).join("");

  catList.querySelectorAll("[data-del-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.delCat;
      state.categories = state.categories.filter((c) => c.id !== id);
      if (state.selectedCategoryId === id) state.selectedCategoryId = "all";
      saveState();
      renderSettingsView();
      renderCategoryFilter();
    });
  });
}

function renderNavigation() {
  document.querySelectorAll("[data-view]").forEach((el) => {
    const isActive = el.dataset.view === state.activeView;
    el.classList.toggle("active", isActive);
    if (el.hasAttribute("aria-selected")) {
      el.setAttribute("aria-selected", String(isActive));
    }
  });

  const views = ["day", "week", "month", "inbox", "settings"];
  for (const v of views) {
    const panel = document.getElementById(`view-${v}`);
    const active = v === state.activeView;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  }

  const showDateNav = ["day", "week", "month"].includes(state.activeView);
  document.getElementById("dateNavControls").classList.toggle("hidden", !showDateNav);
  document.getElementById("categoryFilterBar").classList.toggle("hidden", state.activeView === "settings");
}

function renderAll() {
  renderProfiles();
  renderCategoryFilter();
  renderNavigation();

  if (state.activeView === "day") renderDayView();
  else if (state.activeView === "week") renderWeekView();
  else if (state.activeView === "month") renderMonthView();
  else if (state.activeView === "inbox") renderInboxView();
  else if (state.activeView === "settings") renderSettingsView();
}

function openEventModal(ev = null, defaultDateISO = null, defaultTime = null) {
  const modal = document.getElementById("eventModal");
  const form = document.getElementById("eventForm");
  form.reset();

  const catSelect = document.getElementById("eventCategory");
  catSelect.innerHTML = state.categories
    .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.icon)} ${escapeHtml(c.name)}</option>`)
    .join("");

  const profSelect = document.getElementById("eventProfile");
  profSelect.innerHTML = state.profiles
    .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`)
    .join("");

  const targetDate = defaultDateISO || state.selectedDate || formatDateISO(new Date());
  document.getElementById("eventOccurrenceDate").value = targetDate;

  const checklistContainer = document.getElementById("eventChecklistContainer");
  checklistContainer.innerHTML = "";

  document.querySelectorAll("#weekdaysSelector .day-chip").forEach((chip) => chip.classList.remove("active"));

  if (ev) {
    document.getElementById("eventModalTitle").textContent = "Редактировать событие";
    document.getElementById("eventId").value = ev.id;
    document.getElementById("eventTitle").value = ev.title;
    profSelect.value = ev.profileId || state.activeProfileId;
    if (ev.categoryId && state.categories.some((c) => c.id === ev.categoryId)) {
      catSelect.value = ev.categoryId;
    }
    document.getElementById("eventAllDay").checked = Boolean(ev.allDay);
    document.getElementById("eventStartTime").value = ev.startTime || "09:00";
    document.getElementById("eventEndTime").value = ev.endTime || "10:00";
    document.getElementById("eventRepeatType").value = ev.repeatType || "none";
    document.getElementById("eventDate").value = ev.startDate || targetDate;
    document.getElementById("eventIntervalDays").value = ev.intervalDays || 2;
    document.getElementById("eventLocation").value = ev.location || "";
    document.getElementById("eventNotes").value = ev.notes || "";

    if (Array.isArray(ev.weekdays)) {
      ev.weekdays.forEach((d) => {
        const chip = document.querySelector(`#weekdaysSelector .day-chip[data-day="${d}"]`);
        if (chip) chip.classList.add("active");
      });
    }

    (ev.checklist || []).forEach((item) => addChecklistRow(item.text, item.done));
    document.getElementById("btnDeleteEvent").classList.remove("hidden");

    const isRecurring = ["weekly", "interval", "monthly"].includes(ev.repeatType);
    document.getElementById("recurringEditActions").classList.toggle("hidden", !isRecurring);
  } else {
    document.getElementById("eventModalTitle").textContent = "Новое событие";
    document.getElementById("eventId").value = "";
    profSelect.value = state.activeProfileId;
    document.getElementById("eventDate").value = targetDate;
    if (defaultTime) {
      document.getElementById("eventStartTime").value = defaultTime;
      const [hh, mm] = defaultTime.split(":").map(Number);
      const nextH = String(Math.min(23, hh + 1)).padStart(2, "0");
      document.getElementById("eventEndTime").value = `${nextH}:${String(mm).padStart(2, "0")}`;
    }
    if (state.activeView === "inbox") {
      document.getElementById("eventRepeatType").value = "unscheduled";
    }
    const dayNum = parseDateISO(targetDate).getDay();
    const defaultChip = document.querySelector(`#weekdaysSelector .day-chip[data-day="${dayNum}"]`);
    if (defaultChip) defaultChip.classList.add("active");

    document.getElementById("btnDeleteEvent").classList.add("hidden");
    document.getElementById("recurringEditActions").classList.add("hidden");
  }

  updateEventModalVisibility();
  modal.showModal();
}

function updateEventModalVisibility() {
  const allDay = document.getElementById("eventAllDay").checked;
  const repeatType = document.getElementById("eventRepeatType").value;

  document.getElementById("eventTimeFields").classList.toggle("hidden", allDay || repeatType === "unscheduled");
  document.getElementById("repeatDateField").classList.toggle("hidden", repeatType === "unscheduled");
  document.getElementById("repeatWeekdaysField").classList.toggle("hidden", repeatType !== "weekly");
  document.getElementById("repeatIntervalField").classList.toggle("hidden", repeatType !== "interval");
}

function addChecklistRow(text = "", done = false) {
  const container = document.getElementById("eventChecklistContainer");
  const row = document.createElement("div");
  row.className = "checklist-item-row";
  row.innerHTML = `
    <input type="checkbox" ${done ? "checked" : ""} />
    <input type="text" class="input-control" placeholder="Подзадача..." value="${escapeHtml(text)}" />
    <button type="button" class="btn-icon btn-sm" aria-label="Удалить пункт">✕</button>
  `;
  row.querySelector("button").addEventListener("click", () => row.remove());
  container.appendChild(row);
}

function handleEventFormSubmit(e) {
  e.preventDefault();
  const idInput = document.getElementById("eventId").value;
  const title = document.getElementById("eventTitle").value.trim();
  if (!title) return;

  const weekdays = Array.from(document.querySelectorAll("#weekdaysSelector .day-chip.active"))
    .map((btn) => Number(btn.dataset.day));

  const checklist = Array.from(document.querySelectorAll("#eventChecklistContainer .checklist-item-row"))
    .map((row) => ({
      done: row.querySelector('input[type="checkbox"]').checked,
      text: row.querySelector('input[type="text"]').value.trim()
    }))
    .filter((item) => item.text.length > 0);

  const existing = idInput ? state.events.find((x) => x.id === idInput) : null;

  const payload = {
    id: existing ? existing.id : uid("ev"),
    title,
    profileId: document.getElementById("eventProfile").value,
    categoryId: document.getElementById("eventCategory").value,
    allDay: document.getElementById("eventAllDay").checked,
    startTime: document.getElementById("eventStartTime").value || "09:00",
    endTime: document.getElementById("eventEndTime").value || "10:00",
    repeatType: document.getElementById("eventRepeatType").value,
    startDate: document.getElementById("eventDate").value || formatDateISO(new Date()),
    weekdays,
    intervalDays: Math.max(1, Number(document.getElementById("eventIntervalDays").value) || 1),
    location: document.getElementById("eventLocation").value.trim(),
    notes: document.getElementById("eventNotes").value.trim(),
    checklist,
    cancelledDates: existing ? (existing.cancelledDates || []) : []
  };

  if (existing) {
    state.events = state.events.map((x) => (x.id === existing.id ? payload : x));
  } else {
    state.events.push(payload);
  }

  saveState();
  document.getElementById("eventModal").close();
  renderAll();
}

function openProfilesModal() {
  const modal = document.getElementById("profilesModal");
  const list = document.getElementById("profilesList");

  list.innerHTML = state.profiles.map((p) => {
    const canDelete = state.profiles.length > 1;
    return `
      <div class="manage-row">
        <span>${escapeHtml(p.name)} ${p.id === state.activeProfileId ? "(активен)" : ""}</span>
        <div>
          <button type="button" class="btn-secondary btn-sm" data-select-prof="${escapeHtml(p.id)}">Выбрать</button>
          ${canDelete ? `<button type="button" class="btn-danger btn-sm" data-del-prof="${escapeHtml(p.id)}">✕</button>` : ""}
        </div>
      </div>
    `;
  }).join("");

  list.querySelectorAll("[data-select-prof]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeProfileId = btn.dataset.selectProf;
      saveState();
      modal.close();
      renderAll();
    });
  });

  list.querySelectorAll("[data-del-prof]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.delProf;
      state.profiles = state.profiles.filter((p) => p.id !== id);
      if (state.activeProfileId === id) {
        state.activeProfileId = state.profiles[0].id;
      }
      saveState();
      openProfilesModal();
      renderAll();
    });
  });

  modal.showModal();
}

function shiftPeriod(direction) {
  if (state.activeView === "day") {
    state.selectedDate = addDaysISO(state.selectedDate, direction);
  } else if (state.activeView === "week") {
    state.selectedDate = addDaysISO(state.selectedDate, direction * 7);
  } else if (state.activeView === "month") {
    const dt = parseDateISO(state.selectedDate);
    dt.setMonth(dt.getMonth() + direction);
    state.selectedDate = formatDateISO(dt);
  }
  saveState();
  renderAll();
}

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `planner-backup-${formatDateISO(new Date())}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const def = createDefaultState();
      state = {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) },
        profiles: Array.isArray(parsed.profiles) && parsed.profiles.length ? parsed.profiles : def.profiles,
        categories: Array.isArray(parsed.categories) ? parsed.categories : def.categories,
        events: Array.isArray(parsed.events) ? parsed.events : [],
        completions: parsed.completions && typeof parsed.completions === "object" ? parsed.completions : {}
      };
      saveState();
      applyAppearance();
      renderAll();
      alert("Данные успешно импортированы.");
    } catch {
      alert("Не удалось прочитать файл JSON.");
    }
  };
  reader.readAsText(file);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeView = btn.dataset.view;
      saveState();
      renderAll();
    });
  });

  const onProfileChange = (e) => {
    state.activeProfileId = e.target.value;
    saveState();
    renderAll();
  };
  document.getElementById("profileSelect").addEventListener("change", onProfileChange);
  document.getElementById("profileSelectMobile").addEventListener("change", onProfileChange);

  document.getElementById("btnManageProfiles").addEventListener("click", openProfilesModal);
  document.getElementById("btnManageProfilesMobile").addEventListener("click", openProfilesModal);
  document.getElementById("btnCloseProfilesModal").addEventListener("click", () => document.getElementById("profilesModal").close());

  document.getElementById("addProfileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newProfileName");
    const name = input.value.trim();
    if (!name) return;
    const newProf = { id: uid("prof"), name };
    state.profiles.push(newProf);
    state.activeProfileId = newProf.id;
    input.value = "";
    saveState();
    openProfilesModal();
    renderAll();
  });

  document.getElementById("btnPrevPeriod").addEventListener("click", () => shiftPeriod(-1));
  document.getElementById("btnNextPeriod").addEventListener("click", () => shiftPeriod(1));
  document.getElementById("btnToday").addEventListener("click", () => {
    state.selectedDate = formatDateISO(new Date());
    saveState();
    renderAll();
  });

  document.getElementById("btnQuickAddDesktop").addEventListener("click", () => openEventModal(null, state.selectedDate));
  document.getElementById("btnFabAdd").addEventListener("click", () => openEventModal(null, state.selectedDate));
  document.getElementById("btnCloseEventModal").addEventListener("click", () => document.getElementById("eventModal").close());

  document.getElementById("eventAllDay").addEventListener("change", updateEventModalVisibility);
  document.getElementById("eventRepeatType").addEventListener("change", updateEventModalVisibility);
  document.getElementById("btnAddChecklistItem").addEventListener("click", () => addChecklistRow("", false));

  document.querySelectorAll("#weekdaysSelector .day-chip").forEach((chip) => {
    chip.addEventListener("click", () => chip.classList.toggle("active"));
  });

  document.getElementById("eventForm").addEventListener("submit", handleEventFormSubmit);

  document.getElementById("btnDeleteEvent").addEventListener("click", () => {
    const id = document.getElementById("eventId").value;
    if (!id) return;
    state.events = state.events.filter((ev) => ev.id !== id);
    saveState();
    document.getElementById("eventModal").close();
    renderAll();
  });

  document.getElementById("btnCancelSingleOccurrence").addEventListener("click", () => {
    const id = document.getElementById("eventId").value;
    const occDate = document.getElementById("eventOccurrenceDate").value;
    if (!id || !occDate) return;
    const ev = state.events.find((x) => x.id === id);
    if (ev) {
      ev.cancelledDates = Array.from(new Set([...(ev.cancelledDates || []), occDate]));
      saveState();
      document.getElementById("eventModal").close();
      renderAll();
    }
  });

  document.getElementById("quickInboxForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("quickInboxInput");
    const title = input.value.trim();
    if (!title) return;
    state.events.push({
      id: uid("ev"),
      title,
      profileId: state.activeProfileId,
      categoryId: state.categories[0]?.id || "default",
      allDay: true,
      startTime: "09:00",
      endTime: "10:00",
      repeatType: "unscheduled",
      startDate: formatDateISO(new Date()),
      weekdays: [],
      intervalDays: 1,
      location: "",
      notes: "",
      checklist: [],
      cancelledDates: []
    });
    input.value = "";
    saveState();
    renderInboxView();
  });

  document.getElementById("settingTheme").addEventListener("change", (e) => {
    state.settings.theme = e.target.value;
    saveState();
    applyAppearance();
  });

  document.getElementById("settingFontSize").addEventListener("change", (e) => {
    state.settings.fontSize = e.target.value;
    saveState();
    applyAppearance();
  });

  document.getElementById("btnSaveGridSettings").addEventListener("click", () => {
    const sHour = Math.max(0, Math.min(22, Number(document.getElementById("settingStartHour").value) || 7));
    const eHour = Math.max(sHour + 1, Math.min(24, Number(document.getElementById("settingEndHour").value) || 22));
    const step = Number(document.getElementById("settingStepMin").value) === 30 ? 30 : 60;
    state.settings.startHour = sHour;
    state.settings.endHour = eHour;
    state.settings.stepMin = step;
    saveState();
    renderAll();
    alert("Настройки сетки сохранены.");
  });

  document.getElementById("btnOpenCategoryModal").addEventListener("click", () => {
    document.getElementById("categoryForm").reset();
    document.getElementById("categoryModal").showModal();
  });

  document.getElementById("btnCloseCategoryModal").addEventListener("click", () => {
    document.getElementById("categoryModal").close();
  });

  document.getElementById("categoryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("catName").value.trim();
    const icon = document.getElementById("catIcon").value.trim() || "📌";
    const color = document.getElementById("catColor").value || state.settings.accent;
    if (!name) return;
    state.categories.push({ id: uid("cat"), name, icon, color });
    saveState();
    document.getElementById("categoryModal").close();
    renderSettingsView();
    renderCategoryFilter();
  });

  document.getElementById("btnExportJson").addEventListener("click", exportJson);
  document.getElementById("inputImportJson").addEventListener("change", (e) => {
    importJson(e.target.files?.[0]);
    e.target.value = "";
  });

  document.getElementById("btnResetAllData").addEventListener("click", () => {
    if (confirm("Удалить все профили, события и настройки?")) {
      state = createDefaultState();
      saveState();
      applyAppearance();
      renderAll();
    }
  });

  const container = document.getElementById("viewContainer");
  container.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  container.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].screenX;
    const dx = endX - touchStartX;
    if (Math.abs(dx) > 70 && ["day", "week", "month"].includes(state.activeView)) {
      shiftPeriod(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyAppearance();
  bindEvents();
  renderAll();
});
