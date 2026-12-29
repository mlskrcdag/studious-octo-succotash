// Planner: a folder tab holds the day, the folder holds water and up to 3 habits.
const PLANNER = "https://claude.ai/artifact/JaD1bWAEWNKA8V8DK9ir83";
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const dayOfYear = day => day - dayAt(partsOf(day).year, 1, 1) + 1;

const GROUND = { light: "#F6D9DE", dark: "#24080F" }, FOLDER = "#6B1024", INK = "#FFFFFF", SOFT = "#FFFFFFD0", TRACK = { color: INK, opacity: 0.22 }, ONGROUND = { light: "#6B1024", dark: "#F6D9DE" };
const t = (s, font, weight = "regular", o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });

const dayNow = ctx => dayOf(ctx.now, ctx.timeZone);
const goalOf = ctx => Math.max(1, Math.round(settingsOf(ctx).dailyGoal ?? 8));
const habitsOf = ctx => { const list = [...new Set(String(settingsOf(ctx).habits || "").split(/[,;\n]/).map(s => s.trim()).filter(Boolean))].slice(0, 3); return list.length ? list : widget.settings.habits.default.split(", "); };
const entry = (ctx, day = dayNow(ctx)) => ctx.state.log[day] ?? { water: 0, done: [] };
const water = ctx => entry(ctx).water;
const doneOf = ctx => habitsOf(ctx).filter(h => entry(ctx).done.includes(h)).length;
function write(ctx, change) {   // 1 log by day, the last 60 days
  const day = dayNow(ctx), e = entry(ctx);
  ctx.state.log[day] = { water: e.water, done: [...e.done], ...change(e) };
  for (const key of Object.keys(ctx.state.log)) if (+key < day - 60) delete ctx.state.log[key];
}

// The folder runs off the edges. Its tab stands at the left, the ground shows at its right.
const TAB = 46;
function folder(ctx, tab) {
  const x = v => v / ctx.width, y = TAB / ctx.height;
  return Path({ d: [["M", 0, 0], ["L", x(tab), 0], ["C", x(tab + 14), 0, x(tab + 10), y, x(tab + 26), y], ["L", 1, y], ["L", 1, 1], ["L", 0, 1], ["Z"]], fill: FOLDER, ...FULL });
}
const add = word => Button({ action: "add" }, HStack({ spacing: 6, maxWidth: "infinity", height: 40, background: INK, clip: "capsule" },
  Icon("plus", { ...(word ? {} : { label: "Bardak ekle" }), font: 17, weight: "semibold", color: FOLDER }), word ? t("Bardak", 15, "semibold", { color: FOLDER, padding: { trailing: 4 } }) : null));
const undo = n => Button({ action: "undo", hidden: n === 0 }, Icon("arrow-bend-up-left", { label: "Geri al", font: 17, weight: "semibold", color: INK, width: 40, height: 40, border: { color: { color: INK, opacity: 0.4 }, width: 1 }, clip: "circle" }));
const count = (ctx, font) => VStack({ align: "leading", spacing: 2, ...LEFT }, t("Su, bardak", 15, "regular", { color: SOFT }),
  t(water(ctx) + " / " + goalOf(ctx), font, "bold", { contentTransition: "numericText", accentable: true, minScale: 0.7 }));
const short = ctx => t("Su " + water(ctx) + "/" + goalOf(ctx), 28, "bold", { contentTransition: "numericText", accentable: true, minScale: 0.6, ...LEFT });
const glasses = ctx => { const n = water(ctx), goal = goalOf(ctx); return HStack({ spacing: goal > 12 ? 2 : 4, height: 10 }, Array.from({ length: goal }, (_, i) => Capsule({ height: 10, maxWidth: "infinity", fill: i < n ? INK : TRACK }))); };
const habits = (ctx, height, font, spacing = 0) => VStack({ align: "leading", spacing, ...LEFT }, habitsOf(ctx).map(name => {
  const on = entry(ctx).done.includes(name);
  return Button({ action: "tick", args: { name }, ...LEFT }, HStack({ spacing: 10, height, ...LEFT },
    Icon(on ? "check-circle" : "circle", { style: on ? "fill" : "regular", font: 20, color: INK, label: on ? "Tamam" : "Açık", effect: { value: on } }),
    t(name, font, on ? "regular" : "semibold", { color: on ? SOFT : INK, ...LEFT })));
}));

// The last 7 days: a bar for the water of each day.
function week(ctx, h) {
  const now = dayNow(ctx), goal = goalOf(ctx);
  return HStack({ spacing: 0 }, Array.from({ length: 7 }, (_, i) => {
    const day = now - 6 + i, got = entry(ctx, day).water, last = i === 6;
    return VStack({ spacing: 4, maxWidth: "infinity" }, ZStack({ align: "bottom", width: 12, height: h }, Capsule({ width: 12, height: Math.max(12, h * Math.min(1, got / goal)), fill: got || last ? INK : TRACK })),
      t(sayDay(day, "tr", { weekday: "short" }), 13, last ? "semibold" : "regular", { color: last ? INK : SOFT, label: sayDay(day, "tr", { weekday: "long" }) + ", " + got + " bardak" }));
  }));
}
// The year in days: what is gone is full.
function year(ctx, columns, height) {
  const day = dayNow(ctx), n = dayOfYear(day), y = partsOf(day).year, all = dayAt(y + 1, 1, 1) - dayAt(y, 1, 1);
  return VStack({ align: "leading", spacing: 10, ...LEFT }, HStack({ spacing: 8 }, t(y + " yılı", 17, "semibold", LEFT), t(all - n ? all - n + " gün kaldı" : "Son gün", 15, "regular", { color: SOFT })),
    Dots({ data: Array.from({ length: all }, (_, i) => (i < n ? 1 : 0)), columns, gap: 0.3, color: INK, empty: TRACK, today: n - 1, maxWidth: "infinity", height, label: y + " yılının " + n + ". günü" }));
}
const head = s => t(s, 17, "semibold", LEFT);

const lockWords = ctx => { const next = habitsOf(ctx).find(h => !entry(ctx).done.includes(h)); return next ?? "Hepsi tamam"; };
widget = {
  layout: 2,
  initialState: { log: {} },
  refreshMinutes: 720,
  settings: {
    habits: { title: "Alışkanlıklar", type: "text", default: "10 sayfa oku, Hareket et, Şükran yaz" },
    dailyGoal: { title: "Günlük hedef", type: "number", min: 1, max: 16, step: 1, default: 8 },
  },
  timeline(ctx) { return midnights(ctx.now); },
  leftOut: { small: ["tick"] },
  actions: {
    add(ctx) { write(ctx, e => ({ water: Math.min(99, e.water + 1) })); },
    undo(ctx) { write(ctx, e => ({ water: Math.max(0, e.water - 1) })); },
    tick(ctx, args) { write(ctx, e => ({ done: e.done.includes(args.name) ? e.done.filter(h => h !== args.name) : [...e.done, args.name] })); },
  },
  render(ctx) {
    const f = ctx.family, n = water(ctx), small = f === "small", tab = small ? 104 : 168, gap = Spacer({ minLength: 8 });
    const top = HStack({ spacing: 8, height: TAB - 4, ...LEFT }, t(sayDay(dayNow(ctx), "tr", small ? { day: "numeric", month: "short" } : { day: "numeric", month: "long", weekday: "short" }), 15, "semibold", { width: tab - 20, frameAlign: "leading" }),
      small ? null : [Spacer({ minLength: 0 }), Link(PLANNER, t("Planner'ı aç", 15, "semibold", { color: ONGROUND, height: 32 }))]);
    const drink = HStack({ spacing: 12, align: "bottom" }, count(ctx, 34), HStack({ spacing: 8, width: 156, margin: { trailing: -4 } }, undo(n), add(true)));
    const tasks = [t(doneOf(ctx) + " / " + habitsOf(ctx).length + " alışkanlık", 15, "regular", { color: SOFT, ...LEFT }), Spacer({ minLength: 8, maxHeight: 8 }), habits(ctx, 34, 15)];
    let body;
    if (small) body = [short(ctx), gap, HStack({ spacing: 8, margin: { horizontal: -4, bottom: -4 } }, add(), undo(n))];
    else if (f === "medium") body = [HStack({ spacing: 20, ...FULL }, VStack({ align: "leading", spacing: 0, width: 116, maxHeight: "infinity" }, short(ctx), gap, HStack({ spacing: 8, margin: { leading: -4, bottom: -4 } }, add(), undo(n))), habits(ctx, 32, 15))];
    else if (f === "extraWide") body = [HStack({ spacing: 32, align: "top", ...FULL },
      VStack({ align: "leading", spacing: 0, ...FULL }, drink, gap, glasses(ctx), gap, tasks),
      VStack({ align: "leading", spacing: 0, ...FULL }, year(ctx, 31, 130), gap, week(ctx, 44)))];
    else body = [drink, gap, glasses(ctx), gap, tasks, gap, week(ctx, f === "large" ? 32 : 44), f === "extraLarge" ? [gap, year(ctx, 31, 118)] : null];
    return ZStack({ fullBleed: true, padding: 0, containerBackground: { linear: [GROUND, GROUND] }, tint: INK, color: INK, lineGap: 3, align: "topLeading", ...FULL }, folder(ctx, tab),
      VStack({ align: "leading", spacing: 0, padding: { top: 4, horizontal: 20, bottom: 20 }, ...FULL }, top, VStack({ align: "leading", spacing: 0, padding: { top: small || f === "medium" ? 0 : 6 }, ...FULL }, body)));
  },
  lockScreen: {
    circular: ctx => Gauge({ value: Math.min(water(ctx), goalOf(ctx)), max: goalOf(ctx), valueLabel: String(water(ctx)), label: "Su", style: "circularCapacity" }),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, ...LEFT }, Text(doneOf(ctx) + " / " + habitsOf(ctx).length + " alışkanlık", { font: 15, weight: "semibold", lineLimit: 1 }), Text(lockWords(ctx), { font: 15, lineLimit: 1 }), Text("Su " + water(ctx) + " / " + goalOf(ctx), { font: 15, lineLimit: 1 })),
    inline: ctx => Text("Su " + water(ctx) + "/" + goalOf(ctx) + ", " + doneOf(ctx) + "/" + habitsOf(ctx).length + " tamam"),
  },
  control: ctx => ({ title: "Bardak ekle", value: "Su " + water(ctx) + " / " + goalOf(ctx), icon: "drop", action: "add" }),
  extraWide: ctx => widget.render(ctx),
};
