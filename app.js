const STORAGE_KEY = "planner_clean_v7";

const GRADIENT_THEMES = [
  { id: "g01", name: "Neon Indigo", from: "#2563eb", to: "#9333ea", text: "#ffffff", soft: "rgba(147, 51, 234, 0.26)", bg: "#090b14", surface: "#131829", surface2: "#1c233b", border: "#3b4675" },
  { id: "g02", name: "Cyan Amber", from: "#06b6d4", to: "#f59e0b", text: "#091014", soft: "rgba(6, 182, 212, 0.24)", bg: "#071216", surface: "#0e2229", surface2: "#16323c", border: "#1f5a6b" },
  { id: "g03", name: "Crimson Rose", from: "#ef4444", to: "#ec4899", text: "#ffffff", soft: "rgba(239, 68, 68, 0.25)", bg: "#14080d", surface: "#261019", surface2: "#361624", border: "#752443" },
  { id: "g04", name: "Emerald Lime", from: "#10b981", to: "#84cc16", text: "#07130b", soft: "rgba(16, 185, 129, 0.24)", bg: "#07120c", surface: "#0e2418", surface2: "#153322", border: "#226640" },
  { id: "g05", name: "Sunset Fire", from: "#f97316", to: "#e11d48", text: "#ffffff", soft: "rgba(249, 115, 22, 0.25)", bg: "#140a07", surface: "#26130d", surface2: "#361a12", border: "#78351d" },
  { id: "g06", name: "Electric Sky", from: "#38bdf8", to: "#6366f1", text: "#08101c", soft: "rgba(56, 189, 248, 0.24)", bg: "#070e1a", surface: "#0e1c33", surface2: "#16294a", border: "#284d87" },
  { id: "g07", name: "Violet Berry", from: "#c026d3", to: "#f43f5e", text: "#ffffff", soft: "rgba(192, 38, 211, 0.25)", bg: "#140714", surface: "#260e26", surface2: "#361436", border: "#732273" },
  { id: "g08", name: "Gold Royal", from: "#eab308", to: "#7c3aed", text: "#0e0b16", soft: "rgba(234, 179, 8, 0.24)", bg: "#0e0b17", surface: "#1b152b", surface2: "#261e3d", border: "#4d3c7a" }
];

const LESSON_TIME_MAP = {
  "1": "08:00",
  "2": "09:00",
  "3": "10:00",
  "4": "11:00",
  "5": "12:00",
  "6": "13:00",
  "7": "14:00"
};

const I18N = {
  ru: {
    lang_btn: "UA",
    nav_day: "День",
    nav_week: "Неделя",
    nav_schedule: "Расписание",
    nav_shopping: "Покупки",
    nav_settings: "Настройки",
    today: "Сегодня",
    done_for_day: "Выполнено за день",
    no_events_day: "На этот день дел нет",
    free_day: "Свободно",
    add_task_short: "+ Дело",
    shopping_title: "Список покупок",
    shopping_subtitle: "Отмечай купленное или добавляй новое",
    shopping_placeholder: "Что купить (например: вода, рис, курица)",
    shopping_qty_placeholder: "Кол-во / цена",
    shopping_empty: "Список покупок пока пуст",
    btn_add: "Добавить",
    btn_clear_bought: "Убрать купленное",
    bought_removed: "Купленные позиции убраны",
    week_title: "Неделя",
    schedule_title: "Расписание",
    schedule_subtitle: "Вставь текст, выбери скриншот/фото или заполни по дням",
    paste_schedule_lbl: "Быстро закинуть расписание",
    paste_schedule_desc: "Каждая строка — пункт. Пример: 08:30 Математика (каб. 12) или Пн 18:00 Зал",
    paste_schedule_placeholder: "08:30 Математика\n09:25 Итальянский\n10:20 Английский",
    btn_import_schedule: "Закинуть в день",
    btn_photo_schedule: "🖼️ Скриншот / фото",
    photo_modal_title: "Расписание с фото или скриншота",
    photo_loading_ocr: "Распознаю текст...",
    photo_ocr_done: "Готово — проверь строки и нажми «Закинуть в день»",
    photo_ocr_offline: "OCR недоступен без сети — впиши строки вручную ниже",
    photo_ocr_empty: "Текст не нашёлся — впиши строки вручную ниже",
    photo_auto_saved: "Автозаписано в расписание: {count} шт.",
    lbl_photo_ocr_text: "Распознанные строки (можно исправить)",
    btn_another_photo: "Выбрать другой файл",
    btn_apply_photo_sched: "Закинуть в день",
    schedule_empty: "На этот день в расписании пока пусто",
    to_tasks_btn: "В день",
    added_to_tasks: "Добавлено на {date}",
    new_sched_item: "Новый пункт расписания",
    edit_sched_item: "Редактировать пункт",
    lbl_sched_title: "Название / предмет / событие",
    lbl_sched_day: "День недели",
    lbl_sched_time: "Время",
    lbl_sched_room: "Кабинет / место / заметка",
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
    lbl_theme: "Тема оформления",
    desc_theme: "Меняет фон, карточки, рамки и градиентные акценты",
    lbl_auto_photo: "Автозапись по фото / скриншоту",
    desc_auto_photo: "Сразу записывать распознанные строки в расписание",
    lbl_language: "Язык интерфейса",
    lbl_reset_data: "Сбросить все данные",
    desc_reset_data: "Удалит задачи, покупки, расписание и профили",
    btn_reset: "Сбросить",
    confirm_reset: "Сбросить все данные планировщика?",
    default_profile: "Моё",
    cat_all: "Все",
    cat_study: "Учёба",
    cat_work: "Зал",
    cat_health: "Визиты",
    cat_home: "Личное",
    weekdays_short: ["вс", "пн", "вт", "ср", "чт", "пт", "сб"],
    weekdays_mon: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    months_gen: [
      "января", "февраля", "марта", "апреля", "мая", "июня",
      "июля", "августа", "сентября", "октября", "ноября", "декабря"
    ]
  },
  uk: {
    lang_btn: "RU",
    nav_day: "День",
    nav_week: "Тиждень",
    nav_schedule: "Розклад",
    nav_shopping: "Покупки",
    nav_settings: "Налаштування",
    today: "Сьогодні",
    done_for_day: "Виконано за день",
    no_events_day: "На цей день подій немає",
    free_day: "Вільно",
    add_task_short: "+ Справа",
    shopping_title: "Список покупок",
    shopping_subtitle: "Відмічай куплене або додавай нове",
    shopping_placeholder: "Що купити (наприклад: вода, рис, курка)",
    shopping_qty_placeholder: "К-сть / ціна",
    shopping_empty: "Список покупок поки порожній",
    btn_add: "Додати",
    btn_clear_bought: "Прибрати куплене",
    bought_removed: "Куплені позиції прибрано",
    week_title: "Тиждень",
    schedule_title: "Розклад",
    schedule_subtitle: "Встав текст, обери скріншот/фото або заповни по днях",
    paste_schedule_lbl: "Швидко закинути розклад",
    paste_schedule_desc: "Кожен рядок — пункт. Приклад: 08:30 Математика (каб. 12) або Пн 18:00 Зал",
    paste_schedule_placeholder: "08:30 Математика\n09:25 Італійська\n10:20 Англійська",
    btn_import_schedule: "Закинути у день",
    btn_photo_schedule: "🖼️ Скріншот / фото",
    photo_modal_title: "Розклад з фото або скріншота",
    photo_loading_ocr: "Розпізнаю текст...",
    photo_ocr_done: "Готово — перевір рядки та натисни «Закинути у день»",
    photo_ocr_offline: "OCR недоступний без мережі — впиши рядки вручну нижче",
    photo_ocr_empty: "Текст не знайдено — впиши рядки вручну нижче",
    photo_auto_saved: "Автозаписано у розклад: {count} шт.",
    lbl_photo_ocr_text: "Розпізнані рядки (можна виправити)",
    btn_another_photo: "Обрати інший файл",
    btn_apply_photo_sched: "Закинути у день",
    schedule_empty: "На цей день у розкладі поки порожньо",
    to_tasks_btn: "У день",
    added_to_tasks: "Додано на {date}",
    new_sched_item: "Новий пункт розкладу",
    edit_sched_item: "Редагувати пункт",
    lbl_sched_title: "Назва / предмет / подія",
    lbl_sched_day: "День тижня",
    lbl_sched_time: "Час",
    lbl_sched_room: "Кабінет / місце / нотатка",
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
    lbl_theme: "Тема оформлення",
    desc_theme: "Змінює фон, картки, рамки та градієнтні акценти",
    lbl_auto_photo: "Автозапис за фото / скріншотом",
    desc_auto_photo: "Одразу записувати розпізнані рядки у розклад",
    lbl_language: "Мова інтерфейсу",
    lbl_reset_data: "Скинути всі дані",
    desc_reset_data: "Видалить завдання, покупки, розклад та профілі",
    btn_reset: "Скинути",
    confirm_reset: "Скинути всі дані планувальника?",
    default_profile: "Моє",
    cat_all: "Усі",
    cat_study: "Навчання",
    cat_work: "Зал",
    cat_health: "Візити",
    cat_home: "Особисте",
    weekdays_short: ["нд", "пн", "вт", "ср", "чт", "пт", "сб"],
    weekdays_mon: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"],
    months_gen: [
      "січня", "лютого", "березня", "квітня", "травня", "червня",
      "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"
    ]
  }
};

const CATEGORY_KEYS = ["all", "study", "work", "health", "home"];
const VALID_TABS = ["day", "week", "schedule", "shopping", "settings"];

function pad2(n) {
  return String(n).padStart(2, "0");
}

function toIsoDate(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseIsoDate(str) {
  const parts = String(str || "").split("-").map(Number);
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function getMondayIndex(isoStr) {
  const d = parseIsoDate(isoStr);
  return (d.getDay() + 6) % 7;
}

function getNextDateForWeekday(monIdx) {
  const now = new Date();
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const curIdx = (base.getDay() + 6) % 7;
  const diff = (monIdx - curIdx + 7) % 7;
  base.setDate(base.getDate() + diff);
  return toIsoDate(base);
}

function createDefaultState(lang = "ru") {
  const dict = I18N[lang] || I18N.ru;
  const pid = "p_" + Date.now();
  return {
    lang,
    themeId: "g01",
    autoRecordFromPhoto: true,
    tab: "day",
    activeProfileId: pid,
    selectedDate: toIsoDate(new Date()),
    activeCategory: "all",
    profiles: [{ id: pid, name: dict.default_profile }],
    tasks: [],
    schedule: [],
    shopping: []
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
    const mappedTab = parsed.tab === "backlog" ? "shopping" : (parsed.tab === "month" ? "schedule" : parsed.tab);
    return {
      lang,
      themeId,
      autoRecordFromPhoto: typeof parsed.autoRecordFromPhoto === "boolean" ? parsed.autoRecordFromPhoto : true,
      tab: VALID_TABS.includes(mappedTab) ? mappedTab : "day",
      activeProfileId,
      selectedDate: typeof parsed.selectedDate === "string" && parsed.selectedDate ? parsed.selectedDate : fallback.selectedDate,
      activeCategory: CATEGORY_KEYS.includes(parsed.activeCategory) ? parsed.activeCategory : "all",
      profiles,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      schedule: Array.isArray(parsed.schedule) ? parsed.schedule : [],
      shopping: Array.isArray(parsed.shopping) ? parsed.shopping : []
    };
  } catch {
    return createDefaultState("ru");
  }
}

let state = loadState();
let toastTimer = null;
let pendingPhotoDayIdx = 0;

function showToast(msg) {
  let toast = document.getElementById("miniToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "miniToast";
    toast.className = "mini-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.remove("hidden");
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.classList.add("hidden"), 200);
  }, 1800);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function applyTheme() {
  const g = GRADIENT_THEMES.find((item) => item.id === state.themeId) || GRADIENT_THEMES[0];
  const root = document.documentElement;
  root.style.setProperty("--bg", g.bg);
  root.style.setProperty("--surface", g.surface);
  root.style.setProperty("--surface-2", g.surface2);
  root.style.setProperty("--border", g.border);
  root.style.setProperty("--border-strong", g.to);
  root.style.setProperty("--grad-from", g.from);
  root.style.setProperty("--grad-to", g.to);
  root.style.setProperty("--grad-text", g.text);
  root.style.setProperty("--accent", g.to);
  root.style.setProperty("--accent-soft", g.soft);
  root.dataset.themeId = g.id;

  document.body.style.backgroundColor = g.bg;
  document.body.style.backgroundImage = `radial-gradient(circle at 50% -10%, ${g.soft}, transparent 60%)`;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", g.bg);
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
  const dict = I18N[state.lang] || I18N.ru;
  const wd = dict.weekdays_short[d.getDay()];
  const monthGen = dict.months_gen[d.getMonth()];
  return `${wd}, ${d.getDate()} ${monthGen}`;
}

function getProfileTasks() {
  return state.tasks.filter((item) => item.profileId === state.activeProfileId);
}

function getProfileSchedule() {
  return state.schedule.filter((item) => item.profileId === state.activeProfileId);
}

function getProfileShopping() {
  return state.shopping.filter((item) => item.profileId === state.activeProfileId);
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

function renderTaskRow(task, container, idx = 0) {
  const row = document.createElement("div");
  row.className = "task-item anim-item" + (task.done ? " done" : "");
  row.style.animationDelay = `${Math.min(idx * 35, 210)}ms`;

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
    const isActive = btn.dataset.tab === state.tab;
    btn.classList.toggle("active", isActive);
    const icon = btn.querySelector(".nav-icon");
    if (icon && isActive) {
      icon.classList.remove("nav-icon-pop");
      void icon.offsetWidth;
      icon.classList.add("nav-icon-pop");
    }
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
  const showCats = state.tab === "day" || state.tab === "week";
  catBar.classList.toggle("hidden", !showCats);

  if (showCats) {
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
  }

  const showDateNav = state.tab === "day" || state.tab === "week" || state.tab === "schedule";
  document.getElementById("dateNavControls").classList.toggle("hidden", !showDateNav);
  document.getElementById("fabAddBtn").classList.toggle("hidden", state.tab === "settings" || state.tab === "shopping");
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
  progCard.className = "card anim-item";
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
    empty.className = "empty-box anim-item";
    empty.textContent = t("no_events_day");
    main.appendChild(empty);
    return;
  }

  dayTasks.forEach((task, idx) => renderTaskRow(task, main, idx));
}

function renderWeekView(main) {
  const days = getWeekDays(state.selectedDate);
  document.getElementById("viewTitle").textContent = t("week_title");
  document.getElementById("viewSubtitle").textContent = `${days[0]} — ${days[6]}`;

  const profileTasks = filterByCategory(getProfileTasks());

  days.forEach((iso, dIdx) => {
    const card = document.createElement("div");
    card.className = "card anim-item";
    card.style.animationDelay = `${Math.min(dIdx * 35, 210)}ms`;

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
      items.forEach((task, idx) => renderTaskRow(task, listWrap, idx));
      card.appendChild(listWrap);
    }

    main.appendChild(card);
  });
}

function preprocessImageForOcr(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.max(1.5, Math.min(3, 1800 / Math.max(img.width || 1, 1)));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.filter = "contrast(1.45) brightness(1.08) grayscale(1)";
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas);
        } catch {
          resolve(file);
        }
      };
      img.onerror = () => resolve(file);
      img.src = String(reader.result || "");
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

const KNOWN_SUBJECTS = [
  { re: /\bmatematica\s*applicata\b/i, label: "Matematica applicata" },
  { re: /\beconomia\s*aziendale\b/i, label: "Economia aziendale" },
  { re: /\btrattamento\s*testi\b/i, label: "Trattamento testi" },
  { re: /\bsc\.?\s*motorie\b/i, label: "Sc. motorie" },
  { re: /\bdisegno\s*\+?\s*arte\b/i, label: "Disegno + arte" },
  { re: /\binglese\b/i, label: "Inglese" },
  { re: /\bfrancese\b/i, label: "Francese" },
  { re: /\bspagnolo\b/i, label: "Spagnolo" },
  { re: /\bitaliano\b/i, label: "Italiano" },
  { re: /\bstoria\b/i, label: "Storia" },
  { re: /\bgeografia\b/i, label: "Geografia" },
  { re: /\bscienze\b/i, label: "Scienze" },
  { re: /\bdiritto\b/i, label: "Diritto" },
  { re: /\bfisica\b/i, label: "Fisica" },
  { re: /\binformatica\b/i, label: "Informatica" },
  { re: /\breligione\b/i, label: "Religione" },
  { re: /\bmatematica\b/i, label: "Matematica" }
];

const TEACHER_WORDS_RE = /\b(COLLOGROSSO|SANTANGELO|BIGERNI|GIORGI|MAPELLI|PANNUTI|RAFFAELE|DIOLOSA|DIOLOSÀ|LASI|LIGUORI|D'ASCOLI|DASCOLI|SAGULO|DIMATTIA|MALACRIDA|TRENTO|MANFREDINI|MIRABILE|ANTONGIROLAMI|FORMAGGIA|CALI|LUCCHINI|TUVERI|COTRONEO|SCIUTO|MAROTTA|FORMISANO|MANCINO|LUPO|CUOMO|SCHICCHI|CON|SU)\b/gi;

function extractCleanSubjectTitle(rawTitle) {
  let s = String(rawTitle || "").trim();
  if (!s) return "";

  const matchedSubjects = [];
  for (const subj of KNOWN_SUBJECTS) {
    if (subj.re.test(s)) {
      matchedSubjects.push(subj.label);
    }
  }
  if (matchedSubjects.length) {
    return Array.from(new Set(matchedSubjects)).join(" / ");
  }

  s = s.replace(TEACHER_WORDS_RE, " ").replace(/[(),.:;\/]+/g, " ").replace(/\s+/g, " ").trim();
  const words = s.split(" ").filter(Boolean);
  const deduped = [];
  for (const w of words) {
    if (!deduped.length || deduped[deduped.length - 1].toLowerCase() !== w.toLowerCase()) {
      deduped.push(w);
    }
  }
  return deduped.join(" ").trim();
}

function parseScheduleLine(rawLine, fallbackDayIdx) {
  let line = String(rawLine || "").replace(/[|]/g, " ").replace(/\s+/g, " ").trim();
  if (!line) return null;
  if (/^(lunedi|lunedì|martedi|martedì|mercoledi|mercoledì|giovedi|giovedì|venerdi|venerdì|sabato|domenica|1at|1ba|orario\b)/i.test(line)) {
    return null;
  }

  let dayIdx = fallbackDayIdx;
  let rest = line;

  const dayMap = {
    "пн": 0, "пон": 0, "понедельник": 0, "понеділок": 0, "mon": 0, "lun": 0, "lunedi": 0, "lunedì": 0,
    "вт": 1, "вторник": 1, "вівторок": 1, "tue": 1, "mar": 1, "martedi": 1, "martedì": 1,
    "ср": 2, "срд": 2, "среда": 2, "середа": 2, "wed": 2, "mer": 2, "mercoledi": 2, "mercoledì": 2,
    "чт": 3, "четверг": 3, "четвер": 3, "thu": 3, "gio": 3, "giovedi": 3, "giovedì": 3,
    "пт": 4, "пятница": 4, "п'ятниця": 4, "пятниця": 4, "fri": 4, "ven": 4, "venerdi": 4, "venerdì": 4,
    "сб": 5, "суббота": 5, "субота": 5, "sat": 5, "sab": 5, "sabato": 5,
    "вс": 6, "нд": 6, "воскресенье": 6, "неділя": 6, "sun": 6, "dom": 6, "domenica": 6
  };

  const dayMatch = rest.match(/^([а-яіїєёa-zàèéìòù']+)[.,:\s-]+(.*)$/i);
  if (dayMatch) {
    const token = dayMatch[1].toLowerCase();
    if (Object.prototype.hasOwnProperty.call(dayMap, token)) {
      dayIdx = dayMap[token];
      rest = dayMatch[2].trim();
    }
  }

  let time = "";
  const timeMatch = rest.match(/^(\d{1,2}[:.]\d{2})\s*[-–—]?\s*(.*)$/);
  if (timeMatch) {
    const [hh, mm] = timeMatch[1].replace(".", ":").split(":").map(Number);
    if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
      time = `${pad2(hh)}:${pad2(mm)}`;
      rest = timeMatch[2].trim();
    }
  } else {
    const lessonNumMatch = rest.match(/^([1-7])(?:[.:)]|\s+(?=[a-zà-ÿа-яіїєё]))\s*(.*)$/i);
    if (lessonNumMatch && LESSON_TIME_MAP[lessonNumMatch[1]]) {
      time = LESSON_TIME_MAP[lessonNumMatch[1]];
      rest = lessonNumMatch[2].trim();
    }
  }

  let room = "";
  const roomMatch = rest.match(/\(([^)]+)\)\s*$/);
  if (roomMatch) {
    room = roomMatch[1].trim();
    rest = rest.replace(roomMatch[0], "").trim();
  } else {
    const codeMatch = rest.match(/\b((?:LINGUE|SCI|DIR-ECO|LET|MAT|INF|DIS|GEO|REL)\s*\d{1,2}|PALESTRA|LAB\.\s*INFO\.\s*\d)\b/i);
    if (codeMatch) {
      room = codeMatch[1].toUpperCase().replace(/\s+/g, " ");
      rest = rest.replace(codeMatch[0], "").trim();
    }
  }

  const title = extractCleanSubjectTitle(rest);
  if (!title) return null;
  return { dayIdx, time, title, room };
}

function importScheduleText(rawText, fallbackDayIdx) {
  const lines = String(rawText || "").split(/\r?\n/);
  let added = 0;
  for (const line of lines) {
    const parsed = parseScheduleLine(line, fallbackDayIdx);
    if (!parsed || !parsed.title) continue;
    const isDup = state.schedule.some(
      (x) =>
        x.profileId === state.activeProfileId &&
        x.dayIdx === parsed.dayIdx &&
        (x.time || "") === (parsed.time || "") &&
        x.title.toLowerCase() === parsed.title.toLowerCase()
    );
    if (isDup) continue;
    state.schedule.push({
      id: "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      profileId: state.activeProfileId,
      dayIdx: parsed.dayIdx,
      time: parsed.time,
      title: parsed.title,
      room: parsed.room
    });
    added++;
  }
  return added;
}

function cleanOcrLines(rawText) {
  return String(rawText || "")
    .split(/\r?\n/)
    .map((l) => l.replace(/[|]/g, " ").replace(/\s+/g, " ").trim())
    .filter((l) => l.length >= 2)
    .join("\n");
}

function renderScheduleView(main) {
  const activeDayIdx = getMondayIndex(state.selectedDate);
  const dict = I18N[state.lang] || I18N.ru;

  document.getElementById("viewTitle").textContent = t("schedule_title");
  document.getElementById("viewSubtitle").textContent = `${dict.weekdays_mon[activeDayIdx]} · ${formatLongDate(state.selectedDate)}`;

  const dayStrip = document.createElement("div");
  dayStrip.className = "day-strip anim-item";
  dict.weekdays_mon.forEach((label, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "day-pill" + (idx === activeDayIdx ? " active" : "");
    btn.textContent = label;
    btn.addEventListener("click", () => {
      state.selectedDate = getNextDateForWeekday(idx);
      saveState();
      render();
    });
    dayStrip.appendChild(btn);
  });
  main.appendChild(dayStrip);

  const importCard = document.createElement("div");
  importCard.className = "card anim-item";
  importCard.innerHTML = `
    <div class="settings-label">${t("paste_schedule_lbl")}</div>
    <div class="settings-desc" style="margin-bottom:8px;">${t("paste_schedule_desc")}</div>
  `;

  const textarea = document.createElement("textarea");
  textarea.rows = 3;
  textarea.placeholder = t("paste_schedule_placeholder").replace(/\n/g, "\n");

  const importRow = document.createElement("div");
  importRow.className = "schedule-actions-row";

  const photoLabel = document.createElement("label");
  photoLabel.className = "btn-secondary photo-pick-label";
  const photoInput = document.createElement("input");
  photoInput.type = "file";
  photoInput.accept = "image/*";
  photoInput.className = "hidden";
  photoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      openPhotoScheduleModal(file, activeDayIdx);
      e.target.value = "";
    }
  });
  const photoSpan = document.createElement("span");
  photoSpan.textContent = t("btn_photo_schedule");
  photoLabel.appendChild(photoInput);
  photoLabel.appendChild(photoSpan);

  const importBtn = document.createElement("button");
  importBtn.type = "button";
  importBtn.className = "btn-primary";
  importBtn.textContent = t("btn_import_schedule");
  importBtn.addEventListener("click", () => {
    const added = importScheduleText(textarea.value, activeDayIdx);
    if (added > 0) {
      textarea.value = "";
      saveState();
      render();
    }
  });

  importRow.appendChild(photoLabel);
  importRow.appendChild(importBtn);

  importCard.appendChild(textarea);
  importCard.appendChild(importRow);
  main.appendChild(importCard);

  const dayItems = getProfileSchedule()
    .filter((item) => item.dayIdx === activeDayIdx)
    .sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));

  if (!dayItems.length) {
    const empty = document.createElement("div");
    empty.className = "empty-box anim-item";
    empty.textContent = t("schedule_empty");
    main.appendChild(empty);
    return;
  }

  dayItems.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "schedule-row anim-item";
    row.style.animationDelay = `${Math.min(idx * 35, 210)}ms`;

    const timeBadge = document.createElement("div");
    timeBadge.className = "sched-time";
    timeBadge.textContent = item.time || "—:—";

    const info = document.createElement("div");
    info.className = "sched-info";
    info.addEventListener("click", () => openScheduleModal(item));

    const title = document.createElement("div");
    title.className = "task-title";
    title.textContent = item.title;
    info.appendChild(title);

    if (item.room) {
      const room = document.createElement("div");
      room.className = "sched-room";
      room.textContent = item.room;
      info.appendChild(room);
    }

    const toTaskBtn = document.createElement("button");
    toTaskBtn.type = "button";
    toTaskBtn.className = "link-btn";
    toTaskBtn.textContent = t("to_tasks_btn");
    toTaskBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const targetDate = getNextDateForWeekday(item.dayIdx);
      state.tasks.push({
        id: "t_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        profileId: state.activeProfileId,
        title: item.room ? `${item.title} (${item.room})` : item.title,
        date: targetDate,
        time: item.time || "",
        category: "study",
        notes: "",
        done: false
      });
      saveState();
      showToast(t("added_to_tasks", { date: targetDate }));
    });

    row.appendChild(timeBadge);
    row.appendChild(info);
    row.appendChild(toTaskBtn);
    main.appendChild(row);
  });
}

function renderShoppingView(main) {
  document.getElementById("viewTitle").textContent = t("shopping_title");
  document.getElementById("viewSubtitle").textContent = t("shopping_subtitle");

  const formCard = document.createElement("div");
  formCard.className = "card anim-item";

  const form = document.createElement("form");
  form.className = "shopping-form";

  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.className = "input";
  titleInput.placeholder = t("shopping_placeholder");
  titleInput.required = true;

  const qtyInput = document.createElement("input");
  qtyInput.type = "text";
  qtyInput.className = "input shopping-qty";
  qtyInput.placeholder = t("shopping_qty_placeholder");

  const addBtn = document.createElement("button");
  addBtn.type = "submit";
  addBtn.className = "btn-primary";
  addBtn.textContent = t("btn_add");

  form.appendChild(titleInput);
  form.appendChild(qtyInput);
  form.appendChild(addBtn);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    if (!title) return;
    state.shopping.unshift({
      id: "sh_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      profileId: state.activeProfileId,
      title,
      qty: qtyInput.value.trim(),
      bought: false
    });
    saveState();
    render();
  });

  formCard.appendChild(form);
  main.appendChild(formCard);

  const items = getProfileShopping();
  const boughtCount = items.filter((i) => i.bought).length;

  if (boughtCount > 0) {
    const bar = document.createElement("div");
    bar.className = "shopping-toolbar anim-item";
    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "btn-secondary";
    clearBtn.textContent = `${t("btn_clear_bought")} (${boughtCount})`;
    clearBtn.addEventListener("click", () => {
      state.shopping = state.shopping.filter((i) => !(i.profileId === state.activeProfileId && i.bought));
      saveState();
      render();
      showToast(t("bought_removed"));
    });
    bar.appendChild(clearBtn);
    main.appendChild(bar);
  }

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty-box anim-item";
    empty.textContent = t("shopping_empty");
    main.appendChild(empty);
    return;
  }

  items.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "task-item anim-item" + (item.bought ? " done" : "");
    row.style.animationDelay = `${Math.min(idx * 30, 180)}ms`;

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.className = "task-check";
    cb.checked = Boolean(item.bought);
    cb.addEventListener("change", () => {
      item.bought = cb.checked;
      saveState();
      render();
    });

    const body = document.createElement("div");
    body.className = "task-body";

    const title = document.createElement("div");
    title.className = "task-title";
    title.textContent = item.title;
    body.appendChild(title);

    if (item.qty) {
      const meta = document.createElement("div");
      meta.className = "task-meta";
      const qSpan = document.createElement("span");
      qSpan.textContent = item.qty;
      meta.appendChild(qSpan);
      body.appendChild(meta);
    }

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "icon-btn";
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      state.shopping = state.shopping.filter((x) => x.id !== item.id);
      saveState();
      render();
    });

    row.appendChild(cb);
    row.appendChild(body);
    row.appendChild(delBtn);
    main.appendChild(row);
  });
}

function renderSettingsView(main) {
  document.getElementById("viewTitle").textContent = t("settings_title");
  document.getElementById("viewSubtitle").textContent = t("settings_subtitle");

  const activeTheme = GRADIENT_THEMES.find((item) => item.id === state.themeId) || GRADIENT_THEMES[0];

  const themeCard = document.createElement("div");
  themeCard.className = "card anim-item";
  themeCard.innerHTML = `
    <div class="settings-label">${t("lbl_theme")} — <span style="color:${activeTheme.to}">${activeTheme.name}</span></div>
    <div class="settings-desc">${t("desc_theme")}</div>
    <div class="theme-cards-grid" id="gradientPickerGrid"></div>
  `;
  main.appendChild(themeCard);

  const pickerGrid = themeCard.querySelector("#gradientPickerGrid");
  GRADIENT_THEMES.forEach((g) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-option-btn" + (state.themeId === g.id ? " active" : "");
    btn.style.background = g.surface;
    btn.style.borderColor = state.themeId === g.id ? g.to : g.border;
    btn.innerHTML = `
      <span class="theme-grad-bar" style="background: linear-gradient(90deg, ${g.from}, ${g.to});"></span>
      <span class="theme-option-name" style="color: ${state.themeId === g.id ? g.to : '#e5e7eb'};">${g.name}</span>
    `;
    btn.addEventListener("click", () => {
      state.themeId = g.id;
      saveState();
      render();
    });
    pickerGrid.appendChild(btn);
  });

  const autoPhotoCard = document.createElement("div");
  autoPhotoCard.className = "card settings-row anim-item";
  autoPhotoCard.innerHTML = `
    <div>
      <div class="settings-label">${t("lbl_auto_photo")}</div>
      <div class="settings-desc">${t("desc_auto_photo")}</div>
    </div>
  `;
  const autoPhotoToggle = document.createElement("input");
  autoPhotoToggle.type = "checkbox";
  autoPhotoToggle.className = "task-check";
  autoPhotoToggle.checked = Boolean(state.autoRecordFromPhoto);
  autoPhotoToggle.addEventListener("change", () => {
    state.autoRecordFromPhoto = autoPhotoToggle.checked;
    saveState();
  });
  autoPhotoCard.appendChild(autoPhotoToggle);
  main.appendChild(autoPhotoCard);

  const langCard = document.createElement("div");
  langCard.className = "card settings-row anim-item";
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
  resetCard.className = "card settings-row anim-item";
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
  main.classList.remove("view-enter");
  void main.offsetWidth;
  main.classList.add("view-enter");

  if (state.tab === "day") renderDayView(main);
  else if (state.tab === "week") renderWeekView(main);
  else if (state.tab === "schedule") renderScheduleView(main);
  else if (state.tab === "shopping") renderShoppingView(main);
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
  else if (state.tab === "day" || state.tab === "week" || state.tab === "schedule") {
    defaultDate = state.selectedDate;
  }

  document.getElementById("taskDateInput").value = defaultDate;
  document.getElementById("taskTimeInput").value = task ? task.time || "" : "";
  catSelect.value = task ? (task.category || "home") : (state.activeCategory === "all" ? "home" : state.activeCategory);
  document.getElementById("taskNotesInput").value = task ? task.notes || "" : "";

  modal.classList.remove("hidden");
  document.getElementById("taskTitleInput").focus();
}

function openScheduleModal(item = null) {
  const modal = document.getElementById("scheduleModal");
  const dict = I18N[state.lang] || I18N.ru;
  document.getElementById("scheduleModalTitle").textContent = item ? t("edit_sched_item") : t("new_sched_item");
  document.getElementById("lblSchedTitle").textContent = t("lbl_sched_title");
  document.getElementById("lblSchedDay").textContent = t("lbl_sched_day");
  document.getElementById("lblSchedTime").textContent = t("lbl_sched_time");
  document.getElementById("lblSchedRoom").textContent = t("lbl_sched_room");
  document.getElementById("btnSaveSched").textContent = t("btn_save");
  document.getElementById("btnCancelSched").textContent = t("btn_cancel");

  const delBtn = document.getElementById("deleteSchedBtn");
  delBtn.textContent = t("btn_delete");
  delBtn.classList.toggle("hidden", !item);

  const daySelect = document.getElementById("schedDayInput");
  daySelect.innerHTML = "";
  dict.weekdays_mon.forEach((label, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = label;
    daySelect.appendChild(opt);
  });

  const activeDayIdx = getMondayIndex(state.selectedDate);
  document.getElementById("schedIdInput").value = item ? item.id : "";
  document.getElementById("schedTitleInput").value = item ? item.title : "";
  daySelect.value = String(item ? item.dayIdx : activeDayIdx);
  document.getElementById("schedTimeInput").value = item ? (item.time || "") : "";
  document.getElementById("schedRoomInput").value = item ? (item.room || "") : "";

  modal.classList.remove("hidden");
  document.getElementById("schedTitleInput").focus();
}

async function runPhotoOcr(file) {
  const statusEl = document.getElementById("photoStatusText");
  const taEl = document.getElementById("photoOcrTextarea");
  statusEl.textContent = t("photo_loading_ocr");

  if (!window.Tesseract || typeof window.Tesseract.recognize !== "function") {
    statusEl.textContent = t("photo_ocr_offline");
    return;
  }

  try {
    const sourceForOcr = await preprocessImageForOcr(file);
    const langHint = "ita+eng+rus";
    const result = await window.Tesseract.recognize(sourceForOcr, langHint);
    const cleaned = cleanOcrLines(result && result.data && result.data.text);
    if (cleaned) {
      taEl.value = cleaned;
      if (state.autoRecordFromPhoto) {
        const added = importScheduleText(cleaned, pendingPhotoDayIdx);
        if (added > 0) {
          saveState();
          render();
          showToast(t("photo_auto_saved", { count: added }));
          statusEl.textContent = t("photo_auto_saved", { count: added });
          return;
        }
      }
      statusEl.textContent = t("photo_ocr_done");
    } else {
      statusEl.textContent = t("photo_ocr_empty");
    }
  } catch {
    statusEl.textContent = t("photo_ocr_offline");
  }
}

function openPhotoScheduleModal(file, dayIdx) {
  pendingPhotoDayIdx = dayIdx;
  const modal = document.getElementById("photoScheduleModal");
  const img = document.getElementById("photoPreviewImg");
  const ta = document.getElementById("photoOcrTextarea");

  document.getElementById("photoModalTitle").textContent = t("photo_modal_title");
  document.getElementById("lblPhotoOcrText").textContent = t("lbl_photo_ocr_text");
  document.getElementById("lblChooseAnotherPhoto").textContent = t("btn_another_photo");
  document.getElementById("btnCancelPhotoSched").textContent = t("btn_cancel");
  document.getElementById("btnApplyPhotoSched").textContent = t("btn_apply_photo_sched");

  ta.value = "";
  const reader = new FileReader();
  reader.onload = () => {
    img.src = String(reader.result || "");
    img.classList.remove("hidden");
  };
  reader.readAsDataURL(file);

  modal.classList.remove("hidden");
  runPhotoOcr(file);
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

document.getElementById("scheduleForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("schedTitleInput").value.trim();
  if (!title) return;

  const existingId = document.getElementById("schedIdInput").value;
  const dayIdx = Number(document.getElementById("schedDayInput").value) || 0;
  const time = document.getElementById("schedTimeInput").value;
  const room = document.getElementById("schedRoomInput").value.trim();

  if (existingId) {
    const item = state.schedule.find((x) => x.id === existingId);
    if (item) {
      item.title = title;
      item.dayIdx = dayIdx;
      item.time = time;
      item.room = room;
    }
  } else {
    state.schedule.push({
      id: "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      profileId: state.activeProfileId,
      dayIdx,
      time,
      title,
      room
    });
  }

  saveState();
  closeModal("scheduleModal");
  render();
});

document.getElementById("deleteSchedBtn").addEventListener("click", () => {
  const existingId = document.getElementById("schedIdInput").value;
  if (!existingId) return;
  state.schedule = state.schedule.filter((x) => x.id !== existingId);
  saveState();
  closeModal("scheduleModal");
  render();
});

const photoModalInput = document.getElementById("photoModalFileInput");
if (photoModalInput) {
  photoModalInput.removeAttribute("capture");
  photoModalInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      openPhotoScheduleModal(file, pendingPhotoDayIdx);
      e.target.value = "";
    }
  });
}

document.getElementById("btnApplyPhotoSched").addEventListener("click", () => {
  const ta = document.getElementById("photoOcrTextarea");
  const added = importScheduleText(ta.value, pendingPhotoDayIdx);
  if (added > 0) {
    saveState();
    closeModal("photoScheduleModal");
    render();
  }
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

document.getElementById("fabAddBtn").addEventListener("click", () => {
  if (state.tab === "schedule") openScheduleModal();
  else openTaskModal();
});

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
