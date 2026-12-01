const STORAGE_KEY = "planner_pwa_v2";

const GRADIENT_THEMES = [
  { id: "g1", start: "#0618c4", end: "#685de8", text: "#ffffff" },
  { id: "g2", start: "#cde0e2", end: "#e8e3be", text: "#111827" },
  { id: "g3", start: "#ef4444", end: "#ec4899", text: "#ffffff" },
  { id: "g4", start: "#eed4fa", end: "#cad4de", text: "#111827" },
  { id: "g5", start: "#fbd34d", end: "#f497db", text: "#111827" },
  { id: "g6", start: "#a79df9", end: "#b9c5d3", text: "#111827" },
  { id: "g7", start: "#f38ef6", end: "#f9d6f8", text: "#111827" },
  { id: "g8", start: "#e6324b", end: "#cb5aa8", text: "#ffffff" },
  { id: "g9", start: "#3b3461", end: "#2325d4", text: "#ffffff" },
  { id: "g10", start: "#f2812c", end: "#f2b838", text: "#111827" },
  { id: "g11", start: "#292c6d", end: "#7e7dc2", text: "#ffffff" },
  { id: "g12", start: "#ea66c5", end: "#f7b5ea", text: "#111827" },
  { id: "g13", start: "#6e295f", end: "#d94545", text: "#ffffff" },
  { id: "g14", start: "#df51f5", end: "#e381ea", text: "#ffffff" },
  { id: "g15", start: "#4e6ee8", end: "#7b93f5", text: "#ffffff" },
  { id: "g16", start: "#a99bf5", end: "#c4cdf4", text: "#111827" }
];

const I18N = {
  ru: {
    appName: "Планер",
    profile: "Профиль",
    manageProfiles: "Управление профилями",
    navToday: "Сегодня",
    navDayShort: "День",
    navWeek: "Неделя",
    navMonth: "Месяц",
    navTasks: "Задачи",
    navSettings: "Настройки",
    newEventBtn: "+ Новое событие",
    btnToday: "Сегодня",
    completedToday: "Выполнено за день",
    allDayLabel: "Весь день",
    quickTaskPlaceholder: "Быстрая задача без даты и времени...",
    btnAdd: "Добавить",
    langAndNotifTitle: "Язык и уведомления",
    langLabel: "Язык интерфейса / Мова",
    enableNotifLabel: "Ежедневная сводка планов и напоминания",
    digestTimeLabel: "Время утренней сводки",
    testNotifBtn: "Проверить сводку",
    appearanceTitle: "Внешний вид и градиент-темы",
    baseThemeLabel: "Фоновая тема",
    themeAuto: "Авто (системная)",
    themeLight: "Светлая",
    themeDark: "Тёмная",
    themeAmoled: "AMOLED (чисто чёрный)",
    fontSizeLabel: "Размер шрифта",
    fontSmall: "Мелкий",
    fontMedium: "Средний",
    fontLarge: "Крупный",
    gradientThemeLabel: "Цветовая градиент-тема",
    gridSettingsTitle: "Сетка времени дня",
    startHourLabel: "Начало дня (час)",
    endHourLabel: "Конец дня (час)",
    stepMinLabel: "Шаг сетки (минут)",
    step30: "30 минут",
    step60: "60 минут (1 час)",
    saveGridBtn: "Сохранить сетку",
    categoriesTitle: "Категории",
    addCategoryBtn: "+ Категория",
    backupTitle: "Данные, копии и обмен",
    backupDesc: "Сохраняйте копию в JSON, переносите расписание на другое устройство или делитесь готовым набором дел/уроков.",
    exportBtn: "Экспорт в JSON",
    importBtn: "Импорт из JSON",
    resetBtn: "Сбросить все данные",
    newEventModal: "Новое событие",
    editEventModal: "Редактировать событие",
    eventTitleLabel: "Название *",
    categoryLabel: "Категория",
    allDayCheckLabel: "Весь день / без точного времени",
    startTimeLabel: "Начало",
    endTimeLabel: "Окончание",
    repeatLabel: "Повтор",
    repNone: "Разовое (по дате)",
    repWeekly: "Еженедельно (по дням недели)",
    repInterval: "Цикличное (каждые N дней)",
    repMonthly: "Раз в месяц",
    repUnscheduled: "Без даты (в список задач)",
    dateStartLabel: "Дата начала / проведения",
    weekdaysLabel: "Дни недели",
    intervalDaysLabel: "Повторять каждые (дней)",
    locationLabel: "Место / кабинет / адрес",
    notesLabel: "Заметки",
    checklistLabel: "Чек-лист подзадач",
    addChecklistBtn: "+ Пункт",
    cancelOneDayBtn: "Отменить только этот день",
    btnDelete: "Удалить",
    btnSave: "Сохранить",
    newCategoryTitle: "Новая категория",
    iconLabel: "Иконка / эмодзи",
    colorLabel: "Цвет",
    btnCreate: "Создать",
    profilesModalTitle: "Профили / Пространства",
    newProfilePlaceholder: "Новый профиль...",
    allFilter: "Все",
    noDateLabel: "Без даты",
    freeSlot: "Свободно",
    noEventsDay: "На этот день событий нет",
    inboxTitle: "Задачи без даты",
    inboxSubtitle: "Список дел для разбора и планирования",
    inboxEmpty: "Список задач пуст",
    settingsSubtitle: "Язык, уведомления, градиент-темы и данные",
    selectedPrefix: "Выбрано",
    eventsPrefix: "События",
    addDealBtn: "+ Дело",
    activeBadge: "(активен)",
    selectBtn: "Выбрать",
    subtaskPlaceholder: "Подзадача...",
    weekdaysShort: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    defaultProfiles: ["Моё", "Семья / Мама"],
    defaultCats: ["Учёба / Занятия", "Тренировки", "Визиты / Врачи", "Дом / Личное"],
    notifDigestTitle: "Планы на сегодня",
    notifDigestEmpty: "Сегодня у вас нет запланированных дел — свободный день!",
    notifDigestBody: "Сегодня у вас планы на: ",
    notifReminderTitle: "Скоро по расписанию",
    notifGranted: "Уведомления разрешены. Сводка будет приходить в выбранное время.",
    notifDenied: "Браузер заблокировал уведомления. Разрешите их в настройках сайта.",
    notifUnsupported: "Ваш браузер не поддерживает системные уведомления.",
    alertGridSaved: "Настройки сетки сохранены.",
    alertImported: "Данные успешно импортированы.",
    alertImportErr: "Не удалось прочитать файл JSON.",
    confirmReset: "Удалить все профили, события и настройки?"
  },
  uk: {
    appName: "Планер",
    profile: "Профіль",
    manageProfiles: "Керування профілями",
    navToday: "Сьогодні",
    navDayShort: "День",
    navWeek: "Тиждень",
    navMonth: "Місяць",
    navTasks: "Завдання",
    navSettings: "Налаштування",
    newEventBtn: "+ Нова подія",
    btnToday: "Сьогодні",
    completedToday: "Виконано за день",
    allDayLabel: "Весь день",
    quickTaskPlaceholder: "Швидке завдання без дати і часу...",
    btnAdd: "Додати",
    langAndNotifTitle: "Мова та сповіщення",
    langLabel: "Мова інтерфейсу / Язык",
    enableNotifLabel: "Щоденне зведення планів та нагадування",
    digestTimeLabel: "Час ранкового зведення",
    testNotifBtn: "Перевірити зведення",
    appearanceTitle: "Зовнішній вигляд і градієнт-теми",
    baseThemeLabel: "Фонова тема",
    themeAuto: "Авто (системна)",
    themeLight: "Світла",
    themeDark: "Темна",
    themeAmoled: "AMOLED (чисто чорний)",
    fontSizeLabel: "Розмір шрифту",
    fontSmall: "Дрібний",
    fontMedium: "Середній",
    fontLarge: "Великий",
    gradientThemeLabel: "Кольорова градієнт-тема",
    gridSettingsTitle: "Сітка часу дня",
    startHourLabel: "Початок дня (година)",
    endHourLabel: "Кінець дня (година)",
    stepMinLabel: "Крок сітки (хвилин)",
    step30: "30 хвилин",
    step60: "60 хвилин (1 година)",
    saveGridBtn: "Зберегти сітку",
    categoriesTitle: "Категорії",
    addCategoryBtn: "+ Категорія",
    backupTitle: "Дані, копії та обмін",
    backupDesc: "Зберігайте копію в JSON, переносьте розклад на інший пристрій або діліться готовим набором справ/уроків.",
    exportBtn: "Експорт у JSON",
    importBtn: "Імпорт із JSON",
    resetBtn: "Скинути всі дані",
    newEventModal: "Нова подія",
    editEventModal: "Редагувати подію",
    eventTitleLabel: "Назва *",
    categoryLabel: "Категорія",
    allDayCheckLabel: "Весь день / без точного часу",
    startTimeLabel: "Початок",
    endTimeLabel: "Закінчення",
    repeatLabel: "Повтор",
    repNone: "Разова (за датою)",
    repWeekly: "Щотижня (по днях тижня)",
    repInterval: "Циклічна (кожні N днів)",
    repMonthly: "Раз на місяць",
    repUnscheduled: "Без дати (у список завдань)",
    dateStartLabel: "Дата початку / проведення",
    weekdaysLabel: "Дні тижня",
    intervalDaysLabel: "Повторювати кожні (днів)",
    locationLabel: "Місце / кабінет / адреса",
    notesLabel: "Нотатки",
    checklistLabel: "Чек-лист підзавдань",
    addChecklistBtn: "+ Пункт",
    cancelOneDayBtn: "Скасувати тільки цей день",
    btnDelete: "Видалити",
    btnSave: "Зберегти",
    newCategoryTitle: "Нова категорія",
    iconLabel: "Іконка / емодзі",
    colorLabel: "Колір",
    btnCreate: "Створити",
    profilesModalTitle: "Профілі / Простори",
    newProfilePlaceholder: "Новий профіль...",
    allFilter: "Усі",
    noDateLabel: "Без дати",
    freeSlot: "Вільно",
    noEventsDay: "На цей день подій немає",
    inboxTitle: "Завдання без дати",
    inboxSubtitle: "Список справ для розбору та планування",
    inboxEmpty: "Список завдань порожній",
    settingsSubtitle: "Мова, сповіщення, градієнт-теми та дані",
    selectedPrefix: "Обрано",
    eventsPrefix: "Події",
    addDealBtn: "+ Справа",
    activeBadge: "(активний)",
    selectBtn: "Обрати",
    subtaskPlaceholder: "Підзавдання...",
    weekdaysShort: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"],
    defaultProfiles: ["Моє", "Сім'я / Мама"],
    defaultCats: ["Навчання / Заняття", "Тренування", "Візити / Лікарі", "Дім / Особисте"],
    notifDigestTitle: "Плани на сьогодні",
    notifDigestEmpty: "Сьогодні у вас немає запланованих справ — вільний день!",
    notifDigestBody: "Сьогодні у вас плани на: ",
    notifReminderTitle: "Незабаром за розкладом",
    notifGranted: "Сповіщення дозволено. Зведення надходитиме в обраний час.",
    notifDenied: "Браузер заблокував сповіщення. Дозвольте їх у налаштуваннях сайту.",
    notifUnsupported: "Ваш браузер не підтримує системні сповіщення.",
    alertGridSaved: "Налаштування сітки збережено.",
    alertImported: "Дані успішно імпортовано.",
    alertImportErr: "Не вдалося прочитати файл JSON.",
    confirmReset: "Видалити всі профілі, події та налаштування?"
  }
};

function t(key) {
  const lang = state?.settings?.lang === "uk" ? "uk" : "ru";
  return I18N[lang][key] ?? I18N.ru[key] ?? key;
}

function getLocaleCode() {
  return state?.settings?.lang === "uk" ? "uk-UA" : "ru-RU";
}

function createDefaultState() {
  return {
    activeProfileId: "prof_main",
    activeView: "day",
    selectedDate: formatDateISO(new Date()),
    selectedCategoryId: "all",
    profiles: [
      { id: "prof_main", name: "Моё" },
      { id: "prof_family", name: "Семья / Мама" }
    ],
    categories: [
      { id: "cat_school", name: "Учёба / Занятия", icon: "📚", color: "#6366f1" },
      { id: "cat_sport", name: "Тренировки", icon: "💪", color: "#10b981" },
      { id: "cat_visits", name: "Визиты / Врачи", icon: "🩺", color: "#ef4444" },
      { id: "cat_home", name: "Дом / Личное", icon: "🏠", color: "#f59e0b" }
    ],
    events: [],
    completions: {},
    notifLog: {},
    settings: {
      lang: "ru",
      theme: "auto",
      fontSize: "medium",
      gradientId: "g1",
      startHour: 7,
      endHour: 22,
      stepMin: 60,
      notifEnabled: false,
      notifTime: "08:00"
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
      completions: parsed.completions && typeof parsed.completions === "object" ? parsed.completions : {},
      notifLog: parsed.notifLog && typeof parsed.notifLog === "object" ? parsed.notifLog : {}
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
  return dt.toLocaleDateString(getLocaleCode(), {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
}

function uid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function getActiveGradient() {
  return GRADIENT_THEMES.find((g) => g.id === state.settings.gradientId) || GRADIENT_THEMES[0];
}

function applyAppearance() {
  const html = document.documentElement;
  html.lang = state.settings.lang === "uk" ? "uk" : "ru";
  html.setAttribute("data-theme", state.settings.theme);
  html.setAttribute("data-font-size", state.settings.fontSize);

  const grad = getActiveGradient();
  const gradientCss = `linear-gradient(135deg, ${grad.start} 0%, ${grad.end} 100%)`;
  html.style.setProperty("--accent", grad.start);
  html.style.setProperty("--accent-secondary", grad.end);
  html.style.setProperty("--accent-gradient", gradientCss);
  html.style.setProperty("--accent-soft", hexToRgba(grad.start, 0.16));
  html.style.setProperty("--accent-text", grad.text);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", grad.start);
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });

  const wDays = t("weekdaysShort");
  const monthHeader = document.getElementById("monthWeekdaysRow");
  if (monthHeader && Array.isArray(wDays)) {
    monthHeader.innerHTML = wDays.map((d) => `<span>${d}</span>`).join("");
  }
  const dayChips = document.querySelectorAll("#weekdaysSelector .day-chip");
  dayChips.forEach((chip, idx) => {
    if (wDays[idx]) chip.textContent = wDays[idx];
  });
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
  const grad = getActiveGradient();
  return state.categories.find((c) => c.id === catId) || {
    id: "default",
    name: "—",
    icon: "•",
    color: grad.start
  };
}

function eventOccursOnDate(ev, dateISO) {
  if (!ev || ev.repeatType === "unscheduled") return false;
  if (Array.isArray(ev.cancelledDates) && ev.cancelledDates.includes(dateISO)) return false;

  const startISO = ev.startDate || formatDateISO(new Date());
  if (dateISO < startISO) return false;

  if (ev.repeatType === "none") return dateISO === startISO;
  if (ev.repeatType === "weekly") {
    const dayOfWeek = parseDateISO(dateISO).getDay();
    return Array.isArray(ev.weekdays) && ev.weekdays.includes(dayOfWeek);
  }
  if (ev.repeatType === "interval") {
    const step = Math.max(1, Number(ev.intervalDays) || 1);
    const delta = diffDays(startISO, dateISO);
    return delta >= 0 && delta % step === 0;
  }
  if (ev.repeatType === "monthly") {
    return parseDateISO(startISO).getDate() === parseDateISO(dateISO).getDate();
  }
  return false;
}

function getEventsForDate(dateISO, ignoreCategoryFilter = false) {
  return state.events
    .filter((ev) => ev.profileId === state.activeProfileId)
    .filter((ev) => eventOccursOnDate(ev, dateISO))
    .filter((ev) => ignoreCategoryFilter || state.selectedCategoryId === "all" || ev.categoryId === state.selectedCategoryId)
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
  return Boolean(state.completions[`${eventId}__${dateISO || "inbox"}`]);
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
  let html = `<button type="button" class="cat-chip ${allActive}" data-cat="all">${escapeHtml(t("allFilter"))}</button>`;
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
  card.style.setProperty("--event-color", cat.color || getActiveGradient().start);

  const timeLabel = ev.repeatType === "unscheduled"
    ? t("noDateLabel")
    : ev.allDay
      ? t("allDayLabel")
      : `${ev.startTime || ""}${ev.endTime ? ` – ${ev.endTime}` : ""}`;

  const checklistDone = (ev.checklist || []).filter((i) => i.done).length;
  const checklistTotal = (ev.checklist || []).length;
  const checklistBadge = checklistTotal > 0 ? `<span>☑ ${checklistDone}/${checklistTotal}</span>` : "";
  const locBadge = ev.location ? `<span>📍 ${escapeHtml(ev.location)}</span>` : "";

  card.innerHTML = `
    <button type="button" class="event-check-btn">${done ? "✓" : ""}</button>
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

  card.addEventListener("click", () => openEventModal(ev, occurrenceDateISO));
  return card;
}

function renderDayView() {
  const dateISO = state.selectedDate;
  const todayISO = formatDateISO(new Date());
  document.getElementById("viewTitle").textContent = dateISO === todayISO ? t("navToday") : formatHumanDate(dateISO);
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
    slots.push({ label: slotStart, start: slotStart, end: `${eh}:${em}`, events: [] });
  }

  const outsideEvents = [];
  for (const ev of timedEvents) {
    const evStart = ev.startTime || "00:00";
    const matchedSlot = slots.find((s) => evStart >= s.start && evStart < s.end);
    if (matchedSlot) matchedSlot.events.push(ev);
    else outsideEvents.push(ev);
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
    row.innerHTML = `<div class="slot-time">${slot.label}</div><div class="slot-content"></div>`;
    const contentEl = row.querySelector(".slot-content");
    contentEl.addEventListener("click", (e) => {
      if (e.target === contentEl) openEventModal(null, dateISO, slot.label);
    });
    slot.events.forEach((ev) => contentEl.appendChild(renderEventCard(ev, dateISO)));
    timeline.appendChild(row);
  }
}

function renderWeekView() {
  const mondayISO = getMondayISO(state.selectedDate);
  const sundayISO = addDaysISO(mondayISO, 6);
  const todayISO = formatDateISO(new Date());

  document.getElementById("viewTitle").textContent = t("navWeek");
  document.getElementById("viewSubtitle").textContent = `${mondayISO} — ${sundayISO}`;

  const grid = document.getElementById("weekGrid");
  grid.innerHTML = "";

  for (let i = 0; i < 7; i++) {
    const dayISO = addDaysISO(mondayISO, i);
    const dayCard = document.createElement("div");
    dayCard.className = `week-day-card ${dayISO === todayISO ? "is-today" : ""}`;

    const dt = parseDateISO(dayISO);
    const label = dt.toLocaleDateString(getLocaleCode(), { weekday: "short", day: "numeric", month: "short" });
    const evs = getEventsForDate(dayISO);

    dayCard.innerHTML = `
      <div class="week-day-header">
        <span>${escapeHtml(label)}</span>
        <button type="button" class="btn-link" data-add-day="${dayISO}">${escapeHtml(t("addDealBtn"))}</button>
      </div>
      <div class="event-stack"></div>
    `;

    dayCard.querySelector("[data-add-day]").addEventListener("click", () => openEventModal(null, dayISO));

    const stack = dayCard.querySelector(".event-stack");
    if (evs.length === 0) {
      stack.innerHTML = `<div class="empty-state">${escapeHtml(t("freeSlot"))}</div>`;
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

  document.getElementById("viewTitle").textContent = base.toLocaleDateString(getLocaleCode(), { month: "long", year: "numeric" });
  document.getElementById("viewSubtitle").textContent = `${t("selectedPrefix")}: ${formatHumanDate(state.selectedDate)}`;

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
      const color = getCategoryById(ev.categoryId).color || getActiveGradient().start;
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

  document.getElementById("monthSelectedDateLabel").textContent = `${t("eventsPrefix")}: ${formatHumanDate(state.selectedDate)}`;
  const detailsList = document.getElementById("monthDayEvents");
  detailsList.innerHTML = "";
  const selectedEvs = getEventsForDate(state.selectedDate);
  if (selectedEvs.length === 0) {
    detailsList.innerHTML = `<div class="empty-state">${escapeHtml(t("noEventsDay"))}</div>`;
  } else {
    selectedEvs.forEach((ev) => detailsList.appendChild(renderEventCard(ev, state.selectedDate)));
  }
}

function renderInboxView() {
  document.getElementById("viewTitle").textContent = t("inboxTitle");
  document.getElementById("viewSubtitle").textContent = t("inboxSubtitle");

  const list = document.getElementById("inboxList");
  list.innerHTML = "";
  const items = getInboxEvents();
  if (items.length === 0) {
    list.innerHTML = `<div class="empty-state">${escapeHtml(t("inboxEmpty"))}</div>`;
    return;
  }
  items.forEach((ev) => list.appendChild(renderEventCard(ev, "inbox")));
}

function updateNotifStatusHint() {
  const hint = document.getElementById("notifStatusHint");
  if (!hint) return;
  if (!("Notification" in window)) {
    hint.textContent = t("notifUnsupported");
    return;
  }
  if (Notification.permission === "granted") {
    hint.textContent = t("notifGranted");
  } else if (Notification.permission === "denied") {
    hint.textContent = t("notifDenied");
  } else {
    hint.textContent = "";
  }
}

function renderSettingsView() {
  document.getElementById("viewTitle").textContent = t("navSettings");
  document.getElementById("viewSubtitle").textContent = t("settingsSubtitle");

  document.getElementById("settingLang").value = state.settings.lang;
  document.getElementById("settingNotifEnabled").checked = Boolean(state.settings.notifEnabled);
  document.getElementById("settingNotifTime").value = state.settings.notifTime || "08:00";
  document.getElementById("settingTheme").value = state.settings.theme;
  document.getElementById("settingFontSize").value = state.settings.fontSize;
  document.getElementById("settingStartHour").value = state.settings.startHour;
  document.getElementById("settingEndHour").value = state.settings.endHour;
  document.getElementById("settingStepMin").value = String(state.settings.stepMin);
  updateNotifStatusHint();

  const palette = document.getElementById("accentPalette");
  palette.innerHTML = GRADIENT_THEMES.map((g) => {
    const active = state.settings.gradientId === g.id ? "active" : "";
    const bg = `linear-gradient(135deg, ${g.start} 0%, ${g.end} 100%)`;
    return `<button type="button" class="gradient-pill ${active}" data-grad="${g.id}" style="background:${bg}" aria-label="${g.id}"></button>`;
  }).join("");

  palette.querySelectorAll(".gradient-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.settings.gradientId = btn.dataset.grad;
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
      <button type="button" class="btn-danger btn-sm" data-del-cat="${escapeHtml(cat.id)}">${escapeHtml(t("btnDelete"))}</button>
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
    if (el.hasAttribute("aria-selected")) el.setAttribute("aria-selected", String(isActive));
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
  applyTranslations();
  renderProfiles();
  renderCategoryFilter();
  renderNavigation();

  if (state.activeView === "day") renderDayView();
  else if (state.activeView === "week") renderWeekView();
  else if (state.activeView === "month") renderMonthView();
  else if (state.activeView === "inbox") renderInboxView();
  else if (state.activeView === "settings") renderSettingsView();
}

function buildDailyDigestText(dateISO) {
  const events = getEventsForDate(dateISO, true);
  if (events.length === 0) return t("notifDigestEmpty");
  const listStr = events
    .map((ev) => (ev.allDay ? ev.title : `${ev.title} (${ev.startTime})`))
    .join(", ");
  return `${t("notifDigestBody")}${listStr}.`;
}

function sendSystemNotification(title, body) {
  if (!("Notification" in window)) return;
  if (Notification.permission === "granted") {
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready.then((reg) => {
        reg.showNotification(title, { body, icon: "icons/icon.svg" });
      }).catch(() => new Notification(title, { body }));
    } else {
      new Notification(title, { body });
    }
  }
}

function checkScheduledNotifications() {
  if (!state.settings.notifEnabled) return;
  if (!("Notification" in window) || Notification.permission !== "granted") return;

  const now = new Date();
  const todayISO = formatDateISO(now);
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const currentHHMM = `${hh}:${mm}`;

  const digestKey = `digest_${todayISO}_${state.activeProfileId}`;
  const targetTime = state.settings.notifTime || "08:00";
  if (currentHHMM >= targetTime && !state.notifLog[digestKey]) {
    state.notifLog[digestKey] = true;
    saveState();
    sendSystemNotification(t("notifDigestTitle"), buildDailyDigestText(todayISO));
  }

  const nowTotalMin = now.getHours() * 60 + now.getMinutes();
  const todayEvents = getEventsForDate(todayISO, true);
  for (const ev of todayEvents) {
    if (ev.allDay || !ev.startTime || isCompleted(ev.id, todayISO)) continue;
    const [eh, em] = ev.startTime.split(":").map(Number);
    const evMin = eh * 60 + em;
    const diff = evMin - nowTotalMin;
    const remKey = `rem_${todayISO}_${ev.id}`;
    if (diff >= 0 && diff <= 15 && !state.notifLog[remKey]) {
      state.notifLog[remKey] = true;
      saveState();
      sendSystemNotification(t("notifReminderTitle"), `${ev.title} — ${ev.startTime}`);
    }
  }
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
    document.getElementById("eventModalTitle").textContent = t("editEventModal");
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
    document.getElementById("eventModalTitle").textContent = t("newEventModal");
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
    <input type="text" class="input-control" placeholder="${escapeHtml(t("subtaskPlaceholder"))}" value="${escapeHtml(text)}" />
    <button type="button" class="btn-icon btn-sm">✕</button>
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

  if (existing) state.events = state.events.map((x) => (x.id === existing.id ? payload : x));
  else state.events.push(payload);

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
        <span>${escapeHtml(p.name)} ${p.id === state.activeProfileId ? escapeHtml(t("activeBadge")) : ""}</span>
        <div>
          <button type="button" class="btn-secondary btn-sm" data-select-prof="${escapeHtml(p.id)}">${escapeHtml(t("selectBtn"))}</button>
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
      if (state.activeProfileId === id) state.activeProfileId = state.profiles[0].id;
      saveState();
      openProfilesModal();
      renderAll();
    });
  });

  modal.showModal();
}

function shiftPeriod(direction) {
  if (state.activeView === "day") state.selectedDate = addDaysISO(state.selectedDate, direction);
  else if (state.activeView === "week") state.selectedDate = addDaysISO(state.selectedDate, direction * 7);
  else if (state.activeView === "month") {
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
      alert(t("alertImported"));
    } catch {
      alert(t("alertImportErr"));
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

  document.getElementById("settingLang").addEventListener("change", (e) => {
    state.settings.lang = e.target.value === "uk" ? "uk" : "ru";
    saveState();
    applyAppearance();
    renderAll();
  });

  document.getElementById("settingNotifEnabled").addEventListener("change", async (e) => {
    const enabled = e.target.checked;
    if (enabled && "Notification" in window && Notification.permission !== "granted") {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") {
        e.target.checked = false;
        state.settings.notifEnabled = false;
        saveState();
        updateNotifStatusHint();
        return;
      }
    }
    state.settings.notifEnabled = enabled;
    saveState();
    updateNotifStatusHint();
  });

  document.getElementById("settingNotifTime").addEventListener("change", (e) => {
    state.settings.notifTime = e.target.value || "08:00";
    saveState();
  });

  document.getElementById("btnTestNotif").addEventListener("click", async () => {
    const todayISO = formatDateISO(new Date());
    const text = buildDailyDigestText(todayISO);
    if ("Notification" in window) {
      if (Notification.permission !== "granted") {
        await Notification.requestPermission();
      }
      updateNotifStatusHint();
      if (Notification.permission === "granted") {
        sendSystemNotification(t("notifDigestTitle"), text);
        return;
      }
    }
    alert(`${t("notifDigestTitle")}

${text}`);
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
    alert(t("alertGridSaved"));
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
    const color = document.getElementById("catColor").value || getActiveGradient().start;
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
    if (confirm(t("confirmReset"))) {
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
  checkScheduledNotifications();
  setInterval(checkScheduledNotifications, 30000);
});
