// Google Calendar integration for guest houses
document.addEventListener('DOMContentLoaded', function () {
  var calendarEl = document.getElementById('calendar');
  if (!calendarEl) return;

  // Calendar ID — replace with your Google Calendar ID
  var calendarId = '{{ site.google_calendar_id | default: "" }}';

  if (!calendarId) {
    calendarEl.innerHTML = '<p class="calendar-unavailable">Календарь пока не подключён. Звоните для уточнения доступности.</p>';
    return;
  }

  var calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    locale: 'ru',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek'
    },
    navLinks: true,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: true,
    events: {
      googleCalendarId: calendarId,
      className: 'gc-cal-event'
    },
    eventClick: function (info) {
      // Open event details in a new tab
      if (info.event.url) {
        window.open(info.event.url, '_blank');
        info.jsEvent.preventDefault();
      }
    },
    dateClick: function (info) {
      console.log('Date clicked: ' + info.dateStr);
    }
  });

  calendar.render();

  // Style booked days
  var style = document.createElement('style');
  style.textContent = '.fc-daygrid-day.fc-day-today { background-color: #f0fdf0 !important; } ' +
    '.fc-daygrid-day.fc-day-other { opacity: 0.5; }';
  document.head.appendChild(style);
});
