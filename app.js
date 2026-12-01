const STORAGE_KEY = "planner_clean_v1";

const GRADIENT_THEMES = [
  { id: "g01", from: "#0b17b8", to: "#6c48e8", text: "#ffffff", soft: "rgba(108, 72, 232, 0.22)" },
  { id: "g02", from: "#c8e3de", to: "#f5e3b3", text: "#131722", soft: "rgba(200, 227, 222, 0.22)" },
  { id: "g03", from: "#ef4444", to: "#ec4899", text: "#ffffff", soft: "rgba(236, 72, 153, 0.22)" },
  { id: "g04", from: "#edd4f7", to: "#c8d4e3", text: "#131722", soft: "rgba(217, 196, 240, 0.22)" },
  { id: "g05", from: "#f7cf54", to: "#e898e4", text: "#17141f", soft: "rgba(247, 207, 84, 0.22)" },
  { id: "g06", from: "#9b9cf5", to: "#b4c3cc", text: "#121521", soft: "rgba(155, 156, 245, 0.22)" },
  { id: "g07", from: "#e68bf2", to: "#fcebf7", text: "#1d1224", soft: "rgba(230, 139, 242, 0.22)" },
  { id: "g08", from: "#e11d48", to: "#c056b0", text: "#ffffff", soft: "rgba(225, 29, 72, 0.22)" },
  { id: "g09", from: "#3b2c66", to: "#221ce0", text: "#ffffff", soft: "rgba(59, 44, 150, 0.28)" },
  { id: "g10", from: "#f28c28", to: "#f2c438", text: "#1b1407", soft: "rgba(242, 140, 40, 0.22)" },
  { id: "g11", from: "#242254", to: "#7c72c7", text: "#ffffff", soft: "rgba(124, 114, 199, 0.22)" },
  { id: "g12", from: "#f257b2", to: "#fbd6ec", text: "#240d1b", soft: "rgba(242, 87, 178, 0.22)" },
  { id: "g13", from: "#5e2257", to: "#d63b7a", text: "#ffffff", soft: "rgba(214, 59, 122, 0.22)" },
  { id: "g14", from: "#c86df2", to: "#f099ea", text: "#1b0e24", soft: "rgba(200, 109, 242, 0.22)" },
  { id: "g15", from: "#3f62e3", to: "#6c8cf5", text: "#ffffff", soft: "rgba(63, 98, 227, 0.22)" },
  { id: "g16", from: "#9b8cf2", to: "#c9d4fa", text: "#151426", soft: "rgba(155, 140, 242, 0.22)" }
];

const I18N = {
  ru: {
    lang_btn: "UA",
    nav_day: "День",
    nav_week: "Неделя",
    nav_month: "Месяц",
    nav_backlog: "Задачи",
    nav_settings: "Настройки",
    today: "Сегодня",
    done_for_day: "Выполнено за день",
    no_events_day: "На этот день дел нет",
    free_day: "Свободно",
    add_task_short: "+ Дело",
    backlog_title: "Задачи без даты",
    backlog_subtitle: "Список дел для разбора и планирования",
    backlog_placeholder: "Быстрая задача без даты и времени",
    backlog_empty: "Список задач пуст",
    btn_add: "Добавить",
    week_title: "Неделя",
    events_for_date: "СОБЫТИЯ: {date}",
    selected_date: "Выбрано: {date}",
    new_task: "Новая задача",
    edit_task: "Редактировать задачу",
    lbl_title: "Название",
    lbl_date: "Дата",
    lbl_time: "Время",
    lbl_category: "Категория",
    lbl_notes: "Заметки",
    btn_save: "Сохранить",
    btn_cancel: "Отмена",
    btn_delete: "Удалить",
    new_profile: "Новый профиль",
    lbl_profile_name: "Название профиля",
    settings_title: "Настройки",
    settings_subtitle: "Оформление, язык и данные приложения",
    lbl_theme: "Градиент темы",
    desc_theme: "Выбери стиль кнопок и акцентов",
    lbl_language: "Язык интерфейса",
    lbl_reset_data: "Сбросить все данные",
    desc_reset_data: "Удалит задачи, категории и профили в браузере",
    btn_reset: "Сбросить",
    confirm_reset: "Сбросить все данные планировщика?",
    default_profile: "Моё",
    cat_all: "Все",
    cat_study: "Учёба / Занятия",
    cat_work: "Тренировки",
    cat_health: "Визиты / Врачи",
    cat_home: "Дом / Личное",
    weekdays_short: ["вс", "пн", "вт", "ср", "чт", "пт", "сб"],
    weekdays_cal: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"],
    months: [
      "январь", "февраль", "март", "апрель", "май", "июнь",
      "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"
    ],
    months_gen: [
      "января", "февраля", "марта", "апреля", "мая", "июня",
      "июля", "августа", "сентября", "октября", "ноября", "декабря"
    ]
  },
  uk: {
    lang_btn: "RU",
    nav_day: "День",
    nav_week: "Тиждень",
    nav_month: "Місяць",
    nav_backlog: "Завдання",
    nav_settings: "Налаштування",
    today: "Сьогодні",
    done_for_day: "Виконано за день",
    no_events_day: "На цей день подій немає",
    free_day: "Вільно",
    add_task_short: "+ Справа",
    backlog_title: "Завдання без дати",
    backlog_subtitle: "Список справ для розбору та планування",
    backlog_placeholder: "Швидке завдання без дати і часу",
    backlog_empty: "Список завдань порожній",
    btn_add: "Додати",
    week_title: "Тиждень",
    events_for_date: "ПОДІЇ: {date}",
    selected_date: "Обрано: {date}",
    new_task: "Нове завдання",
    edit_task: "Редагувати завдання",
    lbl_title: "Назва",
    lbl_date: "Дата",
    lbl_time: "Час",
    lbl_category: "Категорія",
    lbl_notes: "Нотатки",
    btn_save: "Зберегти",
    btn_cancel: "Скасувати",
    btn_delete: "Видалити",
    new_profile: "Новий профіль",
    lbl_profile_name: "Назва профілю",
    settings_title: "Налаштування",
    settings_subtitle: "Оформлення, мова та дані застосунку",
    lbl_theme: "Градієнт теми",
    desc_theme: "Обери стиль кнопок та акцентів",
    lbl_language: "Мова інтерфейсу",
    lbl_reset_data: "Скинути всі дані",
    desc_reset_data: "Видалить завдання, категорії та профілі в браузері",
    btn_reset: "Скинути",
    confirm_reset: "Скинути всі дані планувальника?",
    default_profile: "Моє",
    cat_all: "Усі",
    cat_study: "Навчання / Заняття",
    cat_work: "Тренування",
    cat_health: "Візити / Лікарі",
    cat_home: "Дім / Особисте",
    weekdays_short: ["нд", "пн", "вт", "ср", "чт", "пт", "сб"],
    weekdays_cal: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"],
    months: [
      "січень", "лютий", "березень", "квітень", "травень", "червень",
      "липень", "серпень", "вересень", "жовтень", "листопад", "грудень"
    ],
    months_gen: [
      "січня", "лютого", "березня", "квітня", "травня", "червня",
      "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"
    ]
  }
};

const CATEGORY_KEYS = ["all", "study", "work", "health", "home"];

function pad2(n) {
  return String(n).padStart(2, "0");
}

function toIsoDate(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseIsoDate(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function createDefaultState(lang = "ru") {
  const dict = I18N[lang] || I18N.ru;
  const pid = "p_" + Date.now();
  return {
    lang,
    themeId: "g01",
    tab: "day",
    activeProfileId: pid,
    selectedDate: toIsoDate(new Date()),
    activeCategory: "all",
    profiles: [{ id: pid, name: dict.default_profile }],
    tasks: []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState("ru");
    const parsed = JSON.parse(raw);
    const lang = parsed.lang === "uk" ? "uk" : "ru";
    const fallback = createDefaultState(lang);
    const profiles = Array.isArray(parsed.profiles) && parsed.profiles.length
      ? parsed.profiles
      : fallback.profiles;
    const activeProfileId = profiles.some((p) => p.id === parsed.activeProfileId)
      ? parsed.activeProfileId
      : profiles[0].id;
    const themeId = GRADIENT_THEMES.some((g) => g.id === parsed.themeId) ? parsed.themeId : "g01";
    return {
      lang,
      themeId,
      tab: ["day", "week", "month", "backlog", "settings"].includes(parsed.tab) ? parsed.tab : "day",
      activeProfileId,
      selectedDate: typeof parsed.selectedDate === "string" && parsed.selectedDate ? parsed.selectedDate : fallback.selectedDate,
      activeCategory: CATEGORY_KEYS.includes(parsed.activeCategory) ? parsed.activeCategory : "all",
      profiles,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : []
    };
  } catch {
    return createDefaultState("ru");
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function applyTheme() {
  const g = GRADIENT_THEMES.find((item) => item.id === state.themeId) || GRADIENT_THEMES[0];
  const root = document.documentElement;
  root.style.setProperty("--grad-from", g.from);
  root.style.setProperty("--grad-to", g.to);
  root.style.setProperty("--grad-text", g.text);
  root.style.setProperty("--accent", g.to);
  root.style.setProperty("--accent-soft", g.soft);
}

function syncDefaultProfileNameOnLangSwitch(prevLang, nextLang) {
  const prevDefault = (I18N[prevLang] && I18N[prevLang].default_profile) || "Моё";
  const nextDefault = (I18N[nextLang] && I18N[nextLang].default_profile) || "Моє";
  if (
    state.profiles.length === 1 &&
    (state.profiles[0].name === prevDefault ||
      state.profiles[0].name === "Личное" ||
      state.profiles[0].name === "Особисте" ||
      state.profiles[0].name === "Моё" ||
      state.profiles[0].name === "Моє")
  ) {
    state.profiles[0].name = nextDefault;
  }
}

function t(key, params = {}) {
  const dict = I18N[state.lang] || I18N.ru;
  let str = dict[key] ?? I18N.ru[key] ?? key;
  for (const [k, v] of Object.entries(params)) {
    str = str.replace(`{${k}}`, v);
  }
  return str;
}

function formatLongDate(isoStr) {
  const d = parseIsoDate(isoStr);
  const dict = I18N[state.lang];
  const wd = dict.weekdays_short[d.getDay()];
  const monthGen = dict.months_gen[d.getMonth()];
  return `${wd}, ${d.getDate()} ${monthGen}`;
}

function formatMonthYear(d) {
  const dict = I18N[state.lang];
  return state.lang === "uk"
    ? `${dict.months[d.getMonth()]} ${d.getFullYear()} р.`
    : `${dict.months[d.getMonth()]} ${d.getFullYear()}`;
}

function getProfileTasks() {
  return state.tasks.filter((item) => item.profileId === state.activeProfileId);
}

function filterByCategory(list) {
  if (state.activeCategory === "all") return list;
  return list.filter((item) => item.category === state.activeCategory);
}

function getCategoryLabel(catKey) {
  return t("cat_" + catKey);
}

function shiftPeriod(delta) {
  const cur = parseIsoDate(state.selectedDate);
  if (state.tab === "week") {
    cur.setDate(cur.getDate() + delta * 7);
  } else if (state.tab === "month") {
    cur.setMonth(cur.getMonth() + delta);
  } else {
    cur.setDate(cur.getDate() + delta);
  }
  state.selectedDate = toIsoDate(cur);
  saveState();
  render();
}

function getWeekDays(baseIso) {
  const d = parseIsoDate(baseIso);
  const mondayOffset = (d.getDay() + 6) % 7;
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - mondayOffset);
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    return toIsoDate(day);
  });
}

function renderTaskRow(task, container) {
  const row = document.createElement("div");
  row.className = "task-item" + (task.done ? " done" : "");

  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.className = "task-check";
  cb.checked = Boolean(task.done);
  cb.addEventListener("change", () => {
    task.done = cb.checked;
    saveState();
    render();
  });

  const body = document.createElement("div");
  body.className = "task-body";
  body.addEventListener("click", () => openTaskModal(task));

  const title = document.createElement("div");
  title.className = "task-title";
  title.textContent = task.title;

  const meta = document.createElement("div");
  meta.className = "task-meta";
  if (task.time) {
    const timeSpan = document.createElement("span");
    timeSpan.textContent = task.time;
    meta.appendChild(timeSpan);
  }
  if (task.date) {
    const dateSpan = document.createElement("span");
    dateSpan.textContent = task.date;
    meta.appendChild(dateSpan);
  }
  const catSpan = document.createElement("span");
  catSpan.textContent = getCategoryLabel(task.category || "home");
  meta.appendChild(catSpan);

  body.appendChild(title);
  body.appendChild(meta);
  row.appendChild(cb);
  row.appendChild(body);
  container.appendChild(row);
}

function renderChrome() {
  applyTheme();
  document.documentElement.lang = state.lang;
  document.getElementById("langToggleBtn").textContent = t("lang_btn");
  document.getElementById("todayBtn").textContent = t("today");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === state.tab);
  });

  const select = document.getElementById("profileSelect");
  select.innerHTML = "";
  state.profiles.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    opt.selected = p.id === state.activeProfileId;
    select.appendChild(opt);
  });

  const catBar = document.getElementById("categoryBar");
  catBar.innerHTML = "";
  CATEGORY_KEYS.forEach((key) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-chip" + (state.activeCategory === key ? " active" : "");
    btn.textContent = getCategoryLabel(key);
    btn.addEventListener("click", () => {
      state.activeCategory = key;
      saveState();
      render();
    });
    catBar.appendChild(btn);
  });

  const showDateNav = state.tab === "day" || state.tab === "week" || state.tab === "month";
  document.getElementById("dateNavControls").classList.toggle("hidden", !showDateNav);
  document.getElementById("fabAddBtn").classList.toggle("hidden", state.tab === "settings");
}

function renderDayView(main) {
  const todayIso = toIsoDate(new Date());
  const isToday = state.selectedDate === todayIso;
  document.getElementById("viewTitle").textContent = isToday
    ? t("today")
    : formatLongDate(state.selectedDate);
  document.getElementById("viewSubtitle").textContent = isToday
    ? formatLongDate(state.selectedDate)
    : state.selectedDate;

  const dayTasks = filterByCategory(
    getProfileTasks().filter((item) => item.date === state.selectedDate)
  ).sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));

  const doneCount = dayTasks.filter((item) => item.done).length;
  const totalCount = dayTasks.length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  const progCard = document.createElement("div");
  progCard.className = "card";
  progCard.innerHTML = `
    <div class="progress-row">
      <span>${t("done_for_day")}</span>
      <span>${doneCount} / ${totalCount}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>
  `;
  main.appendChild(progCard);

  if (!dayTasks.length) {
    const empty = document.createElement("div");
    empty.className = "empty-box";
    empty.textContent = t("no_events_day");
    main.appendChild(empty);
    return;
  }

  dayTasks.forEach((task) => renderTaskRow(task, main));
}

function renderWeekView(main) {
  const days = getWeekDays(state.selectedDate);
  document.getElementById("viewTitle").textContent = t("week_title");
  document.getElementById("viewSubtitle").textContent = `${days[0]} — ${days[6]}`;

  const profileTasks = filterByCategory(getProfileTasks());

  days.forEach((iso) => {
    const card = document.createElement("div");
    card.className = "card";

    const header = document.createElement("div");
    header.className = "week-day-header";

    const title = document.createElement("strong");
    title.textContent = formatLongDate(iso);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "link-btn";
    addBtn.textContent = t("add_task_short");
    addBtn.addEventListener("click", () => openTaskModal(null, iso));

    header.appendChild(title);
    header.appendChild(addBtn);
    card.appendChild(header);

    const items = profileTasks
      .filter((item) => item.date === iso)
      .sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));

    if (!items.length) {
      const free = document.createElement("div");
      free.className = "settings-desc";
      free.textContent = t("free_day");
      card.appendChild(free);
    } else {
      const listWrap = document.createElement("div");
      listWrap.style.display = "flex";
      listWrap.style.flexDirection = "column";
      listWrap.style.gap = "8px";
      items.forEach((task) => renderTaskRow(task, listWrap));
      card.appendChild(listWrap);
    }

    main.appendChild(card);
  });
}

function renderMonthView(main) {
  const selDate = parseIsoDate(state.selectedDate);
  document.getElementById("viewTitle").textContent = formatMonthYear(selDate);
  document.getElementById("viewSubtitle").textContent = t("selected_date", {
    date: formatLongDate(state.selectedDate)
  });

  const profileTasks = filterByCategory(getProfileTasks());
  const taskDates = new Set(profileTasks.filter((item) => item.date).map((item) => item.date));

  const gridCard = document.createElement("div");
  gridCard.className = "card";

  const grid = document.createElement("div");
  grid.className = "calendar-grid";

  const dict = I18N[state.lang];
  dict.weekdays_cal.forEach((wd) => {
    const h = document.createElement("div");
    h.className = "cal-weekday";
    h.textContent = wd;
    grid.appendChild(h);
  });

  const year = selDate.getFullYear();
  const month = selDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const startCellDate = new Date(year, month, 1 - startOffset);

  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(startCellDate.getFullYear(), startCellDate.getMonth(), startCellDate.getDate() + i);
    const iso = toIsoDate(cellDate);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cal-day";
    if (cellDate.getMonth() !== month) btn.classList.add("muted");
    if (iso === state.selectedDate) btn.classList.add("selected");

    const num = document.createElement("span");
    num.textContent = String(cellDate.getDate());
    btn.appendChild(num);

    if (taskDates.has(iso)) {
      const dot = document.createElement("span");
      dot.className = "cal-dot";
      btn.appendChild(dot);
    }

    btn.addEventListener("click", () => {
      state.selectedDate = iso;
      saveState();
      render();
    });

    grid.appendChild(btn);
  }

  gridCard.appendChild(grid);
  main.appendChild(gridCard);

  const heading = document.createElement("div");
  heading.className = "settings-label";
  heading.textContent = t("events_for_date", {
    date: formatLongDate(state.selectedDate).toUpperCase()
  });
  main.appendChild(heading);

  const dayItems = profileTasks.filter((item) => item.date === state.selectedDate);
  if (!dayItems.length) {
    const empty = document.createElement("div");
    empty.className = "empty-box";
    empty.textContent = t("no_events_day");
    main.appendChild(empty);
  } else {
    dayItems.forEach((task) => renderTaskRow(task, main));
  }
}

function renderBacklogView(main) {
  document.getElementById("viewTitle").textContent = t("backlog_title");
  document.getElementById("viewSubtitle").textContent = t("backlog_subtitle");

  const form = document.createElement("form");
  form.className = "quick-add-form";

  const input = document.createElement("input");
  input.type = "text";
  input.className = "input";
  input.placeholder = t("backlog_placeholder");
  input.required = true;

  const btn = document.createElement("button");
  btn.type = "submit";
  btn.className = "btn-primary";
  btn.textContent = t("btn_add");

  form.appendChild(input);
  form.appendChild(btn);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    state.tasks.push({
      id: "t_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      profileId: state.activeProfileId,
      title: val,
      date: "",
      time: "",
      category: state.activeCategory === "all" ? "home" : state.activeCategory,
      notes: "",
      done: false
    });
    saveState();
    render();
  });

  main.appendChild(form);

  const backlogItems = filterByCategory(
    getProfileTasks().filter((item) => !item.date)
  );

  if (!backlogItems.length) {
    const empty = document.createElement("div");
    empty.className = "empty-box";
    empty.textContent = t("backlog_empty");
    main.appendChild(empty);
    return;
  }

  backlogItems.forEach((task) => renderTaskRow(task, main));
}

function renderSettingsView(main) {
  document.getElementById("viewTitle").textContent = t("settings_title");
  document.getElementById("viewSubtitle").textContent = t("settings_subtitle");

  const themeCard = document.createElement("div");
  themeCard.className = "card";
  themeCard.innerHTML = `
    <div class="settings-label">${t("lbl_theme")}</div>
    <div class="settings-desc">${t("desc_theme")}</div>
    <div class="gradient-picker-grid" id="gradientPickerGrid"></div>
  `;
  main.appendChild(themeCard);

  const pickerGrid = themeCard.querySelector("#gradientPickerGrid");
  GRADIENT_THEMES.forEach((g) => {
    const pillBtn = document.createElement("button");
    pillBtn.type = "button";
    pillBtn.className = "grad-pill-swatch" + (state.themeId === g.id ? " active" : "");
    pillBtn.style.background = `linear-gradient(90deg, ${g.from}, ${g.to})`;
    pillBtn.setAttribute("aria-label", g.id);
    pillBtn.addEventListener("click", () => {
      state.themeId = g.id;
      saveState();
      render();
    });
    pickerGrid.appendChild(pillBtn);
  });

  const langCard = document.createElement("div");
  langCard.className = "card settings-row";
  langCard.innerHTML = `
    <div>
      <div class="settings-label">${t("lbl_language")}</div>
    </div>
  `;
  const langSelect = document.createElement("select");
  langSelect.style.width = "auto";
  langSelect.innerHTML = `
    <option value="ru" ${state.lang === "ru" ? "selected" : ""}>Русский</option>
    <option value="uk" ${state.lang === "uk" ? "selected" : ""}>Українська</option>
  `;
  langSelect.addEventListener("change", () => {
    const prevLang = state.lang;
    state.lang = langSelect.value === "uk" ? "uk" : "ru";
    syncDefaultProfileNameOnLangSwitch(prevLang, state.lang);
    saveState();
    render();
  });
  langCard.appendChild(langSelect);
  main.appendChild(langCard);

  const resetCard = document.createElement("div");
  resetCard.className = "card settings-row";
  resetCard.innerHTML = `
    <div>
      <div class="settings-label">${t("lbl_reset_data")}</div>
      <div class="settings-desc">${t("desc_reset_data")}</div>
    </div>
  `;
  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "btn-danger";
  resetBtn.textContent = t("btn_reset");
  resetBtn.addEventListener("click", () => {
    if (confirm(t("confirm_reset"))) {
      localStorage.removeItem(STORAGE_KEY);
      state = createDefaultState(state.lang);
      saveState();
      render();
    }
  });
  resetCard.appendChild(resetBtn);
  main.appendChild(resetCard);
}

function render() {
  renderChrome();
  const main = document.getElementById("mainContent");
  main.innerHTML = "";

  if (state.tab === "day") renderDayView(main);
  else if (state.tab === "week") renderWeekView(main);
  else if (state.tab === "month") renderMonthView(main);
  else if (state.tab === "backlog") renderBacklogView(main);
  else if (state.tab === "settings") renderSettingsView(main);
}

function openTaskModal(task = null, presetDate = null) {
  const modal = document.getElementById("taskModal");
  document.getElementById("taskModalTitle").textContent = task ? t("edit_task") : t("new_task");
  document.getElementById("lblTaskTitle").textContent = t("lbl_title");
  document.getElementById("lblTaskDate").textContent = t("lbl_date");
  document.getElementById("lblTaskTime").textContent = t("lbl_time");
  document.getElementById("lblTaskCategory").textContent = t("lbl_category");
  document.getElementById("lblTaskNotes").textContent = t("lbl_notes");
  document.getElementById("btnSaveTask").textContent = t("btn_save");
  document.getElementById("btnCancelTask").textContent = t("btn_cancel");

  const delBtn = document.getElementById("deleteTaskBtn");
  delBtn.textContent = t("btn_delete");
  delBtn.classList.toggle("hidden", !task);

  const catSelect = document.getElementById("taskCategoryInput");
  catSelect.innerHTML = "";
  CATEGORY_KEYS.filter((k) => k !== "all").forEach((k) => {
    const opt = document.createElement("option");
    opt.value = k;
    opt.textContent = getCategoryLabel(k);
    catSelect.appendChild(opt);
  });

  document.getElementById("taskIdInput").value = task ? task.id : "";
  document.getElementById("taskTitleInput").value = task ? task.title : "";

  let defaultDate = "";
  if (task) defaultDate = task.date || "";
  else if (presetDate) defaultDate = presetDate;
  else if (state.tab === "day" || state.tab === "week" || state.tab === "month") {
    defaultDate = state.selectedDate;
  }

  document.getElementById("taskDateInput").value = defaultDate;
  document.getElementById("taskTimeInput").value = task ? task.time || "" : "";
  catSelect.value = task ? (task.category || "home") : (state.activeCategory === "all" ? "home" : state.activeCategory);
  document.getElementById("taskNotesInput").value = task ? task.notes || "" : "";

  modal.classList.remove("hidden");
  document.getElementById("taskTitleInput").focus();
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

document.getElementById("taskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("taskTitleInput").value.trim();
  if (!title) return;

  const existingId = document.getElementById("taskIdInput").value;
  const date = document.getElementById("taskDateInput").value;
  const time = document.getElementById("taskTimeInput").value;
  const category = document.getElementById("taskCategoryInput").value;
  const notes = document.getElementById("taskNotesInput").value.trim();

  if (existingId) {
    const item = state.tasks.find((x) => x.id === existingId);
    if (item) {
      item.title = title;
      item.date = date;
      item.time = time;
      item.category = category;
      item.notes = notes;
    }
  } else {
    state.tasks.push({
      id: "t_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      profileId: state.activeProfileId,
      title,
      date,
      time,
      category,
      notes,
      done: false
    });
  }

  saveState();
  closeModal("taskModal");
  render();
});

document.getElementById("deleteTaskBtn").addEventListener("click", () => {
  const existingId = document.getElementById("taskIdInput").value;
  if (!existingId) return;
  state.tasks = state.tasks.filter((x) => x.id !== existingId);
  saveState();
  closeModal("taskModal");
  render();
});

document.getElementById("addProfileBtn").addEventListener("click", () => {
  document.getElementById("profileModalTitle").textContent = t("new_profile");
  document.getElementById("lblProfileName").textContent = t("lbl_profile_name");
  document.getElementById("btnSaveProfile").textContent = t("btn_save");
  document.getElementById("btnCancelProfile").textContent = t("btn_cancel");
  document.getElementById("profileNameInput").value = "";
  document.getElementById("profileModal").classList.remove("hidden");
  document.getElementById("profileNameInput").focus();
});

document.getElementById("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("profileNameInput").value.trim();
  if (!name) return;
  const newId = "p_" + Date.now();
  state.profiles.push({ id: newId, name });
  state.activeProfileId = newId;
  saveState();
  closeModal("profileModal");
  render();
});

document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", () => closeModal(el.dataset.close));
});

document.getElementById("profileSelect").addEventListener("change", (e) => {
  state.activeProfileId = e.target.value;
  saveState();
  render();
});

document.getElementById("langToggleBtn").addEventListener("click", () => {
  const prevLang = state.lang;
  state.lang = state.lang === "ru" ? "uk" : "ru";
  syncDefaultProfileNameOnLangSwitch(prevLang, state.lang);
  saveState();
  render();
});

document.getElementById("prevBtn").addEventListener("click", () => shiftPeriod(-1));
document.getElementById("nextBtn").addEventListener("click", () => shiftPeriod(1));
document.getElementById("todayBtn").addEventListener("click", () => {
  state.selectedDate = toIsoDate(new Date());
  saveState();
  render();
});

document.getElementById("fabAddBtn").addEventListener("click", () => openTaskModal());

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.tab = btn.dataset.tab;
    saveState();
    render();
  });
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

applyTheme();
render();
