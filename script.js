const hourEl = document.getElementById('hours');
const minuteEl = document.getElementById('minutes');
const secondEl = document.getElementById('seconds');
const ampmEl = document.getElementById('ampm');
const dayNameEl = document.getElementById('dayName');
const dateTextEl = document.getElementById('dateText');
const timezoneEl = document.getElementById('timezone');

function pad(value) {
  return String(value).padStart(2, '0');
}

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12 || 12;

  hourEl.textContent = pad(hours);
  minuteEl.textContent = pad(minutes);
  secondEl.textContent = pad(seconds);
  ampmEl.textContent = ampm;

  dayNameEl.textContent = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
  }).format(now);

  dateTextEl.textContent = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(now);

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  timezoneEl.textContent = tz ? tz.replace('_', ' ') : 'Local Time';
}

updateClock();
setInterval(updateClock, 1000);
