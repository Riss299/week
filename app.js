const DEFAULT_DATE = "2026-09-01";
const $ = (id) => document.getElementById(id);
const MS_DAY = 86400000;
const MONTHS = ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
const WEEKDAYS = ["воскресенье","понедельник","вторник","среда","четверг","пятница","суббота"];

function readSettings() {
  try {
    return {
      date: localStorage.getItem("anchorDate") || DEFAULT_DATE,
      week: Number(localStorage.getItem("anchorWeek") || "1")
    };
  } catch { return { date: DEFAULT_DATE, week: 1 }; }
}
function localDateFromISO(value) {
  const [y,m,d] = value.split("-").map(Number);
  return new Date(y,m-1,d,12,0,0,0);
}
function formatDate(d) { return `${d.getDate()} ${MONTHS[d.getMonth()]}`; }
function formatRange(a,b) {
  if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear())
    return `${a.getDate()}–${b.getDate()} ${MONTHS[b.getMonth()]} ${b.getFullYear()}`;
  return `${formatDate(a)} – ${formatDate(b)} ${b.getFullYear()}`;
}
function render() {
  const settings = readSettings();
  const anchor = localDateFromISO(settings.date);
  const now = new Date();
  const today = new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
  const dayDiff = Math.floor((today-anchor)/MS_DAY);
  const block = Math.floor(dayDiff/7);
  const week = ((settings.week - 1 + block) % 2 + 2) % 2 + 1;
  const start = new Date(anchor.getTime() + block*7*MS_DAY);
  const end = new Date(start.getTime() + 6*MS_DAY);
  const daysLeft = Math.max(0, Math.ceil((new Date(end.getFullYear(),end.getMonth(),end.getDate(),12)-today)/MS_DAY));
  $("weekNumber").textContent = week;
  $("weekName").textContent = week === 1 ? "ЧИСЛИТЕЛЬ" : "ЗНАМЕНАТЕЛЬ";
  $("dateRange").textContent = formatRange(start,end);
  $("todayLabel").textContent = `Сегодня · ${WEEKDAYS[now.getDay()]}, ${formatDate(today)}`;
  $("nextChange").textContent = daysLeft === 0 ? "Следующая неделя начинается завтра" : `Через ${daysLeft} ${daysLeft===1?"день":daysLeft<5?"дня":"дней"}`;
  $("startDate").textContent = `${formatDate(anchor)} ${anchor.getFullYear()} · ${settings.week===1?"первая":"вторая"} неделя`;
  $("anchorDate").value = settings.date;
  $("anchorWeek").value = String(settings.week);
  document.title = `${week} неделя — ${week===1?"числитель":"знаменатель"}`;
}
$("settingsButton").addEventListener("click", () => $("settings").classList.toggle("hidden"));
$("saveSettings").addEventListener("click", () => {
  const date = $("anchorDate").value;
  if (!date) return;
  localStorage.setItem("anchorDate",date);
  localStorage.setItem("anchorWeek",$("anchorWeek").value);
  $("settings").classList.add("hidden");
  render();
});
$("resetSettings").addEventListener("click", () => {
  localStorage.removeItem("anchorDate"); localStorage.removeItem("anchorWeek");
  render();
});
render();
document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
