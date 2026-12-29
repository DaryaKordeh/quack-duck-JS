"use strict";
/*  */
const UI = {
  fa: {
    solved: "باگ حل‌شده",
    streak: "روز پیاپی",
    avg: "میانگین زمان",
    rank: "رتبه",
    send: "بفرست",
    hint: "نمی‌دونم",
    skip: "سؤال بعدی",
    solve: "فهمیدم!",
    copy: "کپی گزارش",
    newBug: "باگ تازه",
    journal: "دفترچه‌ی باگ‌ها",
    export: "خروجی",
    import: "ورودی",
    inputLabel: "توضیح باگ یا جواب تو",
    ph: "باگت رو برای اردک تعریف کن… (Ctrl+Enter)",
    search: "جست‌وجو",
    confirmQ: "واقعاً حل شد؟",
    yes: "آره، حل شد",
    no: "هنوز نه",
    empty: "هنوز باگی ثبت نشده. اولی رو تعریف کن.",
    hello: "کواک! من اردک دیباگرم. بگو چی خراب شده؟ با جزئیات تعریف کن.",
    askSolution:
      "کواک کواک! 🎉 حالا در یک جمله بنویس علت چی بود و چطور درستش کردی.",
    done: "ثبت شد. دفعه‌ی بعد که گیر کردی، دفترچه رو یه نگاه بنداز.",
    closed: "این باگ بسته شده. برای مورد بعدی «باگ تازه» رو بزن.",
    keep: "باشه، ادامه می‌دیم.",
    copied: "گزارش کپی شد",
    noCopy: "کپی نشد",
    nothing: "اول باگ رو تعریف کن",
    del: "حذف",
    delQ: "این باگ برای همیشه حذف بشه؟",
    imported: "وارد شد",
    bad: "فایل معتبر نیست",
    nosave: "ذخیره‌سازی در این مرورگر در دسترس نیست",
    ranks: ["جوجه", "اردک", "اردک کارآگاه", "استاد حوض"],
    min: "دقیقه",
    on: "🔊",
    off: "🔇",
    rProblem: "مشکل",
    rSolution: "راه‌حل",
    rOpen: "هنوز حل نشده",
  },
  en: {
    solved: "Bugs solved",
    streak: "Day streak",
    avg: "Average time",
    rank: "Rank",
    send: "Send",
    hint: "I don't know",
    skip: "Next question",
    solve: "Got it!",
    copy: "Copy report",
    newBug: "New bug",
    journal: "Bug journal",
    export: "Export",
    import: "Import",
    inputLabel: "Your bug or answer",
    ph: "Explain your bug to the duck… (Ctrl+Enter)",
    search: "Search",
    confirmQ: "Is it really solved?",
    yes: "Yes, solved",
    no: "Not yet",
    empty: "No bugs yet. Describe your first one.",
    hello: "Quack! I'm your debugging duck. What's broken? Tell me in detail.",
    askSolution:
      "Quack quack! 🎉 In one sentence: what was the cause, and how did you fix it?",
    done: "Saved. Check the journal next time you get stuck.",
    closed: 'This bug is closed. Press "New bug" for the next one.',
    keep: "Okay, let's keep going.",
    copied: "Report copied",
    noCopy: "Copy failed",
    nothing: "Describe the bug first",
    del: "Delete",
    delQ: "Delete this bug permanently?",
    imported: "Imported",
    bad: "Invalid file",
    nosave: "Storage is unavailable in this browser",
    ranks: ["Duckling", "Duck", "Detective duck", "Pond master"],
    min: "min",
    on: "🔊",
    off: "🔇",
    rProblem: "Problem",
    rSolution: "Solution",
    rOpen: "Not solved yet",
  },
};

/* سؤال‌ها: [سؤال فارسی، English، راهنمای فارسی، English hint]  */
const Q = {
  expected: [
    "انتظار داشتی دقیقاً چه اتفاقی بیفته؟",
    "What exactly did you expect to happen?",
    "یک ورودی مشخص و خروجی درستش رو بنویس.",
    "Write one concrete input and its correct output.",
  ],
  actual: [
    "و در عمل چی شد؟ متن دقیق خطا یا خروجی چیه؟",
    "What happened instead? What is the exact error or output?",
    "کنسول رو باز کن و پیام رو عیناً کپی کن.",
    "Open the console and copy the message verbatim.",
  ],
  changed: [
    "آخرین باری که کار می‌کرد کی بود و بعدش چی عوض شد؟",
    "When did it last work, and what changed since?",
    "git diff یا تاریخچه‌ی فایل رو ببین.",
    "Look at git diff or the file history.",
  ],
  smallest: [
    "کوچک‌ترین تکه کدی که همین باگ رو نشون می‌ده چیه؟",
    "What is the smallest code that still shows the bug?",
    "نصف کد رو موقتاً غیرفعال کن و دوباره اجرا کن.",
    "Disable half of the code and run it again.",
  ],
  assume: [
    "چه چیزی رو «حتماً درسته» فرض کردی ولی هنوز چک نکردی؟",
    "What are you assuming is correct but have not checked?",
    "مقدار متغیرها، مسیر فایل‌ها و اجرا شدن تابع رو بررسی کن.",
    "Check variable values, file paths, and whether the function runs.",
  ],
  hypo: [
    "حدست درباره‌ی علت چیه؟",
    "What is your best guess for the cause?",
    "با «فکر می‌کنم چون…» شروع کن.",
    'Start with "I think it happens because…".',
  ],
  test: [
    "با چه آزمایش ساده‌ای می‌تونی حدست رو رد یا تأیید کنی؟",
    "What simple experiment would confirm or reject that guess?",
    "یک console.log یا breakpoint درست قبل از نقطه‌ی خرابی بذار.",
    "Put a log or breakpoint right before the failure.",
  ],
  explain: [
    "کد رو خط‌به‌خط برام توضیح بده. کجا مطمئن نیستی؟",
    "Walk me through the code line by line. Where are you unsure?",
    "برای هر خط بگو چی می‌گیره و چی برمی‌گردونه.",
    "For each line, say what goes in and what comes out.",
  ],
};
const CATS = {
  nul: {
    keys: [
      "undefined",
      "null",
      "nonetype",
      "nullpointer",
      "cannot read prop",
      "تعریف نشده",
      "خالیه",
    ],
    q: [
      [
        "کدوم متغیر دقیقاً خالیه؟",
        "Which variable exactly is empty?",
        "اسم قبل از نقطه در پیام خطا رو دنبال کن.",
        "Follow the name before the dot in the error.",
      ],
      [
        "این مقدار کجا باید پر می‌شد؟ قبل از استفاده پر شده؟",
        "Where should it get its value, and does that happen before it is used?",
        "ترتیب اجرا رو با log ببین.",
        "Log the order of execution.",
      ],
    ],
  },
  async: {
    keys: [
      "async",
      "await",
      "promise",
      "then(",
      "callback",
      "settimeout",
      "غیرهمزمان",
    ],
    q: [
      [
        "ترتیب واقعی اجرای خط‌ها چیه؟",
        "In what order do the lines actually run?",
        "قبل و بعد از await لاگ بذار.",
        "Log before and after each await.",
      ],
      [
        "جایی await یا مدیریت خطا جا نیفتاده؟",
        "Is an await or error handler missing somewhere?",
        "هر تابع async رو دنبال کن.",
        "Follow every async function.",
      ],
    ],
  },
  loop: {
    keys: [
      "loop",
      "for(",
      "for (",
      "while",
      "index",
      "out of range",
      "out of bounds",
      "حلقه",
      "اندیس",
      "آرایه",
    ],
    q: [
      [
        "در اولین و آخرین دور حلقه مقدارها چی هستن؟",
        "What are the values on the first and last iteration?",
        "با آرایه‌ی صفر و یک عضوی هم امتحان کن.",
        "Try arrays of length zero and one.",
      ],
      [
        "شرط پایان دقیقاً < باید باشه یا <= ؟",
        "Should the end condition be < or <= ?",
        "آخرین اندیس معتبر length-1 است.",
        "The last valid index is length-1.",
      ],
    ],
  },
  css: {
    keys: [
      "css",
      "flex",
      "grid",
      "margin",
      "padding",
      "responsive",
      "z-index",
      "استایل",
      "چیدمان",
      "وسط چین",
      "ریسپانسیو",
    ],
    q: [
      [
        "در DevTools کدوم قانون CSS واقعاً روی عنصر اعمال شده؟",
        "In DevTools, which CSS rule actually applies to the element?",
        "قانون‌های خط‌خورده رو ببین.",
        "Look for crossed-out rules.",
      ],
      [
        "اندازه‌ی عنصر والد چقدره؟",
        "How big is the parent element?",
        "موقتاً outline: 2px solid red بده.",
        "Temporarily add outline: 2px solid red.",
      ],
    ],
  },
  net: {
    keys: [
      "api",
      "fetch",
      "request",
      "response",
      "cors",
      "404",
      "500",
      "http",
      "سرور",
      "درخواست",
    ],
    q: [
      [
        "کد وضعیت و بدنه‌ی پاسخ در تب Network چیه؟",
        "What are the status code and body in the Network tab?",
        "درخواست ناموفق رو باز کن.",
        "Open the failed request.",
      ],
      [
        "همین درخواست بیرون از برنامه هم خطا می‌ده؟",
        "Does the same request fail outside your app?",
        "با curl یا Postman بفرستش.",
        "Send it with curl or Postman.",
      ],
    ],
  },
  git: {
    keys: [
      "git",
      "merge",
      "commit",
      "push",
      "pull",
      "conflict",
      "branch",
      "گیت",
      "کانفلیکت",
    ],
    q: [
      [
        "خروجی git status چی می‌گه؟",
        "What does git status say?",
        "قبل از هر دستور خطرناک یک branch پشتیبان بساز.",
        "Make a backup branch before anything risky.",
      ],
      [
        "کدوم شاخه رو داری و می‌خوای به چه وضعیتی برسی؟",
        "Which branch are you on, and what end state do you want?",
        "git log --oneline --graph کمک می‌کنه.",
        "git log --oneline --graph helps.",
      ],
    ],
  },
  type: {
    keys: [
      "typeerror",
      "type error",
      "string",
      "integer",
      "parse",
      "nan",
      "نوع داده",
      "رشته",
      "عدد",
    ],
    q: [
      [
        "نوع واقعی هر مقدار در لحظه‌ی خطا چیه؟",
        "What is the actual type of each value at the failure?",
        "typeof یا type() رو چاپ کن.",
        "Print typeof or type().",
      ],
    ],
  },
  data: {
    keys: [
      "sql",
      "database",
      "query",
      "select",
      "join",
      "دیتابیس",
      "پایگاه داده",
      "کوئری",
    ],
    q: [
      [
        "اگر کوئری رو مستقیم روی دیتابیس بزنی چی برمی‌گرده؟",
        "What does the query return when run directly on the database?",
        "شرط‌ها رو یکی‌یکی اضافه کن.",
        "Add the conditions one at a time.",
      ],
    ],
  },
  env: {
    keys: [
      "works on my machine",
      "deploy",
      "production",
      "install",
      "import",
      "module",
      "dependency",
      "نصب",
      "دیپلوی",
      "روی سیستم من",
    ],
    q: [
      [
        "دو محیط چه فرقی دارن: نسخه‌ها، مسیرها، متغیرهای محیطی؟",
        "How do the two environments differ: versions, paths, env variables?",
        "حروف بزرگ و کوچک اسم فایل‌ها رو هم چک کن.",
        "Also check filename letter case.",
      ],
    ],
  },
  perf: {
    keys: [
      "slow",
      "freeze",
      "memory",
      "performance",
      "timeout",
      "کند",
      "هنگ",
      "حافظه",
    ],
    q: [
      [
        "اندازه گرفتی کدوم بخش بیشترین زمان رو می‌بره؟",
        "Have you measured which part takes the most time?",
        "از تب Performance یا یک profiler استفاده کن.",
        "Use the Performance tab or a profiler.",
      ],
    ],
  },
};

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ");
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function hasKey(text, key) {
  if (!/^[a-z0-9 ]+$/.test(key)) return text.includes(norm(key));
  return new RegExp("(^|[^a-z0-9])" + esc(key) + "($|[^a-z0-9])").test(text);
}
const detect = (text) =>
  Object.keys(CATS).filter((c) =>
    CATS[c].keys.some((k) => hasKey(norm(text), k)),
  );
function looksSolved(text) {
  const t = norm(text);
  if (/(^|[^ن])(فهمیدم|حل شد|درستش کردم|درست شد|پیداش کردم)/.test(t))
    return true;
  return (
    /\b(solved|fixed|got it|found it)\b/.test(t) &&
    !/(not|n't)\s+(\w+\s+)?(solved|fixed|got|found)/.test(t)
  );
}
const getQ = (id) => {
  if (Q[id]) return Q[id];
  const [c, i] = id.split(".");
  return CATS[c].q[+i];
};
function nextQuestion(s) {
  const cat = (n) => s.cats.flatMap((c) => (CATS[c].q[n] ? [c + "." + n] : []));
  const plan = [
    "expected",
    ...cat(0),
    "actual",
    ...cat(1),
    "changed",
    "smallest",
    "assume",
    "hypo",
    "test",
    "explain",
  ];
  return (
    plan.find((id) => !s.asked.includes(id)) ||
    ["assume", "hypo", "test", "explain"][s.messages.length % 4]
  );
}

let canSave = true;
const load = (k, d) => {
  try {
    const v = localStorage.getItem("quack." + k);
    return v ? JSON.parse(v) : d;
  } catch {
    return d;
  }
};
const store = (k, v) => {
  try {
    localStorage.setItem("quack." + k, JSON.stringify(v));
  } catch {
    if (canSave) {
      canSave = false;
      toast(t("nosave"));
    }
  }
};

const prefs = load("prefs", {
  lang: "fa",
  theme: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  sound: true,
});
const valid = (s) =>
  s &&
  typeof s.id === "string" &&
  Array.isArray(s.messages) &&
  Array.isArray(s.asked) &&
  Array.isArray(s.cats) &&
  s.cats.every((c) => Object.hasOwn(CATS, c)) &&
  s.messages.every((m) => m && typeof m.text === "string");
let sessions = load("sessions", []);
sessions = Array.isArray(sessions) ? sessions.filter(valid) : [];
let cur = null;

const $ = (id) => document.getElementById(id);
const t = (k) => UI[prefs.lang][k];
const li = (s, i) => s[prefs.lang === "fa" ? i : i + 1];
const num = (n) => n.toLocaleString(prefs.lang === "fa" ? "fa-IR" : "en-US");

function fresh() {
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    created: Date.now(),
    cats: [],
    asked: [],
    messages: [],
    status: "open",
    stage: "ask",
    solution: "",
  };
}
const say = (who, text, extra = {}) =>
  cur.messages.push({ who, text, ...extra });
function save() {
  if (!sessions.includes(cur) && cur.messages.length) sessions.unshift(cur);
  store("sessions", sessions);
}

function ask() {
  const id = nextQuestion(cur);
  cur.asked.push(id);
  cur.current = id;
  say("duck", li(getQ(id), 0), { q: id });
}
function send() {
  const text = $("input").value.trim();
  if (!text) return;
  if (cur.status === "solved") return toast(t("closed"));
  if (!cur.messages.length) say("duck", t("hello"));
  say("me", text, { a: cur.stage === "ask" ? cur.current : undefined });
  $("input").value = "";
  if (cur.stage === "solution") {
    cur.solution = text;
    cur.status = "solved";
    cur.solvedAt = Date.now();
    say("duck", t("done"));
  } else {
    detect(text).forEach((c) => {
      if (!cur.cats.includes(c)) cur.cats.push(c);
    });
    if (looksSolved(text)) cur.stage = "confirm";
    else {
      cur.stage = "ask";
      ask();
    }
  }
  save();
  quack();
  render();
}
function solve() {
  if (!cur.messages.some((m) => m.who === "me")) return toast(t("nothing"));
  cur.stage = "solution";
  say("duck", t("askSolution"));
  save();
  quack();
  render();
  $("input").focus();
}
function report() {
  const mine = cur.messages.filter((m) => m.who === "me");
  let out = `## ${t("rProblem")}\n${mine[0].text}\n`;
  mine.slice(1).forEach((m) => {
    if (m.a) out += `\n**${li(getQ(m.a), 0)}**\n${m.text}\n`;
    else if (m.text !== cur.solution && !looksSolved(m.text))
      out += `\n${m.text}\n`;
  });
  return out + `\n## ${t("rSolution")}\n${cur.solution || t("rOpen")}\n`;
}

const day = (ms) => new Date(ms).toDateString();
function streak(list) {
  const days = new Set(list.map((s) => day(s.solvedAt)));
  const d = new Date();
  let n = 0;
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

function render() {
  const de = document.documentElement;
  de.lang = prefs.lang;
  de.dir = prefs.lang === "fa" ? "rtl" : "ltr";
  de.dataset.theme = prefs.theme;
  document
    .querySelectorAll("[data-t]")
    .forEach((e) => (e.textContent = t(e.dataset.t)));
  $("input").placeholder = t("ph");
  $("search").placeholder = t("search");
  $("langBtn").textContent = prefs.lang === "fa" ? "English" : "فارسی";
  $("soundBtn").textContent = prefs.sound ? t("on") : t("off");
  $("themeBtn").textContent = prefs.theme === "dark" ? "☀️" : "🌙";

  const msgs = cur.messages.length
    ? cur.messages
    : [{ who: "duck", text: t("hello") }];
  $("chat").replaceChildren(
    ...msgs.map((m) => {
      const e = document.createElement("li");
      e.className = m.who === "me" ? "me" : "duckmsg";
      e.textContent = m.text;
      return e;
    }),
  );
  $("chat").scrollTop = $("chat").scrollHeight;
  $("bubble").textContent = [...msgs]
    .reverse()
    .find((m) => m.who === "duck").text;

  const open = cur.status === "open",
    asking = open && cur.stage === "ask" && !!cur.current;
  $("confirm").hidden = !(open && cur.stage === "confirm");
  $("hintBtn").disabled = $("skipBtn").disabled = !asking;
  $("solveBtn").disabled = $("sendBtn").disabled = !open;

  const done = sessions.filter((s) => s.status === "solved");
  $("sSolved").textContent = num(done.length);
  $("sStreak").textContent = num(streak(done));
  $("sAvg").textContent = done.length
    ? num(
        Math.max(
          1,
          Math.round(
            done.reduce((a, s) => a + s.solvedAt - s.created, 0) /
              done.length /
              60000,
          ),
        ),
      ) +
      " " +
      t("min")
    : "—";
  $("sRank").textContent =
    t("ranks")[
      done.length >= 20 ? 3 : done.length >= 8 ? 2 : done.length >= 3 ? 1 : 0
    ];
  renderJournal();
}
function renderJournal() {
  const term = norm($("search").value);
  const list = sessions.filter((s) =>
    norm(s.messages.map((m) => m.text).join(" ") + " " + s.solution).includes(
      term,
    ),
  );
  const items = list.map((s) => {
    const row = document.createElement("li"),
      open = document.createElement("button"),
      del = document.createElement("button");
    const first = s.messages.find((m) => m.who === "me");
    open.type = del.type = "button";
    open.className = "open";
    open.textContent =
      (s.status === "solved" ? "✅ " : "🐞 ") + (first ? first.text : "…");
    open.onclick = () => {
      cur = s;
      render();
    };
    del.textContent = "🗑";
    del.setAttribute("aria-label", t("del"));
    del.onclick = () => {
      if (!confirm(t("delQ"))) return;
      sessions = sessions.filter((x) => x !== s);
      if (cur === s) cur = fresh();
      store("sessions", sessions);
      render();
    };
    if (s === cur) row.className = "current";
    row.append(open, del);
    return row;
  });
  if (!sessions.length) {
    const e = document.createElement("li");
    e.textContent = t("empty");
    items.push(e);
  }
  $("journal").replaceChildren(...items);
}
let toastTimer;
function toast(msg) {
  const e = $("toast");
  e.textContent = msg;
  e.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => e.classList.remove("show"), 2000);
}

/* صدای کواک با Web Audio، بدون فایل صوتی */
let audio;
function quack() {
  const d = $("duck");
  d.classList.remove("quack");
  void d.offsetWidth;
  d.classList.add("quack");
  if (!prefs.sound) return;
  try {
    audio = audio || new AudioContext();
    audio.resume();
    const o = audio.createOscillator(),
      f = audio.createBiquadFilter(),
      g = audio.createGain(),
      n = audio.currentTime;
    o.type = "sawtooth";
    o.frequency.setValueAtTime(420, n);
    o.frequency.exponentialRampToValueAtTime(190, n + 0.18);
    f.type = "bandpass";
    f.frequency.value = 1100;
    f.Q.value = 2;
    g.gain.setValueAtTime(0.001, n);
    g.gain.exponentialRampToValueAtTime(0.25, n + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, n + 0.2);
    o.connect(f).connect(g).connect(audio.destination);
    o.start(n);
    o.stop(n + 0.21);
  } catch {
    /* صدا ضروری نیست */
  }
}

const setPref = (k, v) => {
  prefs[k] = v;
  store("prefs", prefs);
  render();
};
$("langBtn").onclick = () => setPref("lang", prefs.lang === "fa" ? "en" : "fa");
$("themeBtn").onclick = () =>
  setPref("theme", prefs.theme === "dark" ? "light" : "dark");
$("soundBtn").onclick = () => setPref("sound", !prefs.sound);
$("duck").onclick = quack;
$("sendBtn").onclick = send;
$("input").onkeydown = (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    send();
  }
};
$("hintBtn").onclick = () => {
  say("duck", "💡 " + li(getQ(cur.current), 2));
  save();
  quack();
  render();
};
$("skipBtn").onclick = () => {
  ask();
  save();
  quack();
  render();
};
$("solveBtn").onclick = solve;
$("yesBtn").onclick = solve;
$("noBtn").onclick = () => {
  cur.stage = "ask";
  say("duck", t("keep"));
  ask();
  save();
  render();
};
$("newBtn").onclick = () => {
  cur = fresh();
  $("input").value = "";
  render();
  $("input").focus();
};
$("search").oninput = renderJournal;
$("copyBtn").onclick = async () => {
  if (!cur.messages.some((m) => m.who === "me")) return toast(t("nothing"));
  try {
    await navigator.clipboard.writeText(report());
    toast(t("copied"));
  } catch {
    toast(t("noCopy"));
  }
};
$("exportBtn").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(sessions, null, 2)], { type: "application/json" }),
  );
  a.download = "quack-journal.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("importBtn").onclick = () => $("file").click();
$("file").onchange = async (e) => {
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (!Array.isArray(data) || !data.every(valid)) throw new Error("bad");
    const ids = new Set(sessions.map((s) => s.id));
    sessions = [...data.filter((s) => !ids.has(s.id)), ...sessions];
    store("sessions", sessions);
    render();
    toast(t("imported"));
  } catch {
    toast(t("bad"));
  }
  e.target.value = "";
};

cur = sessions.find((s) => s.status === "open") || fresh();
render();
