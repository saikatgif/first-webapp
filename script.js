// Target opening date for Techkriti '27 (March 19, 2027, 09:00 IST)
const EVENT_DATE = new Date('2027-03-19T09:00:00+05:30').getTime();

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const statusEl = document.getElementById('countdown-status');

function padZero(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const now = Date.now();
  const distance = EVENT_DATE - now;

  if (distance <= 0) {
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    statusEl.textContent = 'Techkriti is live now!';
    statusEl.classList.remove('hidden');
    return false;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysEl.textContent = padZero(days);
  hoursEl.textContent = padZero(hours);
  minutesEl.textContent = padZero(minutes);
  secondsEl.textContent = padZero(seconds);
  return true;
}

if (updateCountdown()) {
  const timerId = setInterval(() => {
    const running = updateCountdown();
    if (!running) {
      clearInterval(timerId);
    }
  }, 1000);
}

// Registration Modal Logic
const modal = document.getElementById('register-modal');
const closeBtn = document.getElementById('close-modal');
const doneBtn = document.getElementById('done-modal');
const form = document.getElementById('register-form');
const successView = document.getElementById('register-success');
const summaryEl = document.getElementById('register-summary');
const eventSelect = document.getElementById('event-select');
const nameInput = document.getElementById('participant-name');

function openModal(selectedEvent) {
  form.reset();
  form.classList.remove('hidden');
  successView.classList.add('hidden');
  if (selectedEvent) {
    eventSelect.value = selectedEvent;
  }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  nameInput.focus();
}

function closeModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.querySelectorAll('[data-open-modal]').forEach((button) => {
  button.addEventListener('click', () => {
    openModal(button.getAttribute('data-open-modal'));
  });
});

closeBtn.addEventListener('click', closeModal);
doneBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const chosenEvent = eventSelect.value;
  summaryEl.textContent = `Spot reserved for ${name} under "${chosenEvent}". Check your inbox for pass details.`;
  form.classList.add('hidden');
  successView.classList.remove('hidden');
});
