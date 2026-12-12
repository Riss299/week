// 1 сентября 2026 года — начало первой учебной недели.
const START = new Date(2026, 8, 1);
const schedule = [
 {day:0,name:"Понедельник",lessons:[
  {time:"09:00–10:30",name:"Математическая статистика",weeks:[1]},
  {time:"09:00–10:30",name:"Психология семьи",weeks:[2]},
  {time:"10:50–12:20",name:"Возрастная психология"},
  {time:"16:20–17:50",name:"Психодиагностика"},
  {time:"18:00–19:30",name:"Психофизиология",weeks:[1]},
  {time:"18:00–19:30",name:"История",weeks:[2]}]},
 {day:1,name:"Вторник",lessons:[
  {time:"08:50–10:20",name:"История"},
  {time:"11:20–13:40",name:"Психофизиология"}]},
 {day:2,name:"Среда",lessons:[
  {time:"09:30–11:00",name:"Английский"},
  {time:"11:10–15:10",name:"Общая и возрастная психология"}]},
 {day:3,name:"Четверг",lessons:[
  {time:"09:00–10:30",name:"Психология личности"},
  {time:"10:40–12:10",name:"Математическая статистика"},
  {time:"12:30–15:40",name:"Психодиагностика семьи"}]},
 {day:4,name:"Пятница",lessons:[
  {time:"09:00–10:30",name:"Психология личности"},
  {time:"14:30–16:00",name:"Физкультура"}]},
 {day:5,name:"Суббота",lessons:[
  {time:"09:00–10:30",name:"Общая психология",weeks:[1]}]},
 {day:6,name:"Воскресенье",lessons:[]}
];

function getWeek(date){
 const start = new Date(START.getFullYear(),START.getMonth(),START.getDate());
 const current = new Date(date.getFullYear(),date.getMonth(),date.getDate());
 const days = Math.floor((current-start)/86400000);
 return ((Math.floor(days/7)%2)+2)%2+1;
}
function activeLessons(day,week){
 return day.lessons.filter(item=>!item.weeks||item.weeks.includes(week));
}
function lessonHTML(item){
 return `<div class="lesson"><div class="lesson-time">${item.time}</div><div class="lesson-name">${item.name}</div></div>`;
}
function render(){
 const now = new Date();
 const week = getWeek(now);
 const day = schedule[now.getDay()];
 const heading = `${day.name} ${String(now.getDate()).padStart(2,"0")}.${String(now.getMonth()+1).padStart(2,"0")}`;
 document.getElementById("weekNumber").textContent = week;
 document.getElementById("weekCaption").textContent = week===1 ? "первая учебная неделя" : "вторая учебная неделя";
 document.getElementById("weekDate").textContent = "Отсчёт с 1 сентября 2026";
 document.getElementById("weekProgress").style.width = week===1 ? "50%" : "100%";
 document.getElementById("todayHeading").textContent = heading;
 const lessons = activeLessons(day,week);
 document.getElementById("todaySchedule").innerHTML = lessons.length
  ? lessons.map(lessonHTML).join("")
  : '<div class="empty">Сегодня занятий нет. Можно немного выдохнуть ☁️</div>';
 document.getElementById("allScheduleContent").innerHTML = schedule.slice(0,6).map(d =>
  `<div class="day-block"><h3>${d.name}</h3>${
   d.lessons.length ? d.lessons.map(item=>lessonHTML({
    ...item,name:item.name+(item.weeks ? ` · ${item.weeks[0]} нед.` : "")
   })).join("") : '<div class="empty">Занятий нет</div>'
  }</div>`
 ).join("");
}
document.getElementById("scheduleButton").addEventListener("click",()=>{
 const panel = document.getElementById("allSchedule");
 panel.classList.toggle("hidden");
 document.getElementById("scheduleButton").innerHTML =
  panel.classList.contains("hidden") ? 'Моё расписание <span>↗</span>' : 'Скрыть расписание <span>↙</span>';
});
render();
if ("serviceWorker" in navigator) {
 window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
}
