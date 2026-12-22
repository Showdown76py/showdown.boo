const clock = document.getElementById('time');
const parisTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    hour: '2-digit',
    minute: '2-digit'
});

function updateTime() {
    const now = new Date();
    clock.textContent = parisTime.format(now);
    setTimeout(updateTime, 60000 - now.getTime() % 60000);
}

updateTime();
