// Paste your form service URL here (e.g. from Formspree) to receive quote requests.
// While this is empty the form runs in preview mode and sends nothing.
const FORM_ENDPOINT = '';

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

/* ---------- Booking comparison chart ---------- */
const sliders = $$('.sliders input');
function drawChart() {
  const [total, missed, online] = sliders.map(s => Number(s.value));
  sliders.forEach(s => s.previousElementSibling.textContent = s.value + (s.dataset.unit || ''));
  const without = Math.round(total * (1 - missed / 100));
  const withIt = without + Math.round((total - without) * online / 100);
  [['#c-without', without], ['#c-with', withIt]].forEach(([id, booked]) => {
    const [a, b] = $$('.track i', $(id));
    a.style.flexGrow = booked;
    b.style.flexGrow = total - booked;
    a.hidden = !booked;
    b.hidden = booked === total;
    $('p span', $(id)).textContent = `${booked} booked, ${total - booked} lost`;
  });
  const gain = withIt - without;
  $('.gain').textContent = `${gain} more booking${gain === 1 ? '' : 's'} a week in this example`;
}
sliders.forEach(s => s.addEventListener('input', drawChart));
drawChart();

/* ---------- Navigation ---------- */
const nav = $('.nav'), burger = $('.burger'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });

const links = $$('.menu ul a');
const onScroll = () => {
  nav.classList.toggle('scrolled', scrollY > 8);
  let current = links[0];
  links.forEach(a => { if ($(a.hash).getBoundingClientRect().top <= innerHeight * .35) current = a; });
  links.forEach(a => a.classList.toggle('active', a === current));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -5% 0px' });
$$('.reveal').forEach(el => io.observe(el));

/* ---------- Booking demo ---------- */
const booking = $('#booking'), bookBtn = $('button', booking), inbox = $('#inbox');

const date = new Date();
for (let n = 0; n < 4;) {
  date.setDate(date.getDate() + 1);
  if (date.getDay() === 0) continue;
  const text = date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  $('#days').insertAdjacentHTML('beforeend', `<label><input type="radio" name="day" value="${text}" ${n === 0 ? 'checked' : ''}><span>${text}</span></label>`);
  n++;
}

booking.addEventListener('change', () => {
  const time = new FormData(booking).get('time');
  bookBtn.disabled = !time;
  bookBtn.textContent = time ? `Confirm ${time} booking` : 'Pick a time';
});
booking.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(booking);
  if (!d.get('time')) return;
  $('.empty', inbox)?.remove();
  inbox.insertAdjacentHTML('afterbegin', `<li><strong>New booking received</strong>${d.get('service')} · ${d.get('day')} at ${d.get('time')}</li>`);
  while (inbox.children.length > 3) inbox.lastElementChild.remove();
  $('input[name="time"]:checked', booking).disabled = true;
  $('input[name="time"]:checked', booking).checked = false;
  bookBtn.disabled = true;
  bookBtn.textContent = 'Booked. Pick another time';
});

/* ---------- Quote form ---------- */
const quote = $('#quote'), steps = $$('.step', quote), error = $('.error', quote);
const back = $('[data-back]', quote), next = $('[data-next]', quote), send = $('[type="submit"]', quote), result = $('.result', quote);
let step = 0;

function show(i, focus) {
  step = i;
  steps.forEach((s, n) => s.hidden = n !== i);
  back.hidden = i === 0;
  next.hidden = i === steps.length - 1;
  send.hidden = i !== steps.length - 1;
  error.textContent = '';
  $('.progress', quote).textContent = `Step ${i + 1} of ${steps.length}`;
  $('.bar i', quote).style.width = `${(i + 1) / steps.length * 100}%`;
  if (focus) $('input, textarea', steps[i]).focus({ preventScroll: true });
}

function valid() {
  const bad = $$('input, textarea', steps[step]).find(f => !f.checkValidity() || (f.required && f.type !== 'radio' && !f.value.trim()));
  if (!bad) return true;
  error.textContent = bad.name === 'trade' ? 'Please tell us what your business is.'
    : bad.type === 'email' ? 'Please enter a valid email address.'
    : 'Please enter your name.';
  bad.focus();
  return false;
}

next.addEventListener('click', () => { if (valid()) show(step + 1, true); });
back.addEventListener('click', () => show(step - 1, true));
$$('.industry').forEach(card => card.addEventListener('click', () => {
  if (result.hidden) { $('[name="trade"]', quote).value = card.dataset.trade; show(0); }
}));

function finish(title, text, summary) {
  [...quote.children].forEach(c => c.hidden = c !== result);
  result.innerHTML = '<h3></h3><p></p>';
  $('h3', result).textContent = title;
  $('p', result).textContent = text;
  if (summary) {
    const pre = document.createElement('pre');
    pre.textContent = summary;
    result.append(pre);
  }
  result.focus({ preventScroll: true });
}

quote.addEventListener('submit', async e => {
  e.preventDefault();
  if (step < steps.length - 1) { next.click(); return; }
  if (!valid()) return;

  const data = new FormData(quote);
  const summary = [
    ['Business type', data.get('trade')], ['Needs', data.getAll('needs').join(', ')],
    ['Name', data.get('name')], ['Business', data.get('business')],
    ['Email', data.get('email')], ['Phone', data.get('phone')], ['Message', data.get('message')]
  ].filter(row => row[1]).map(row => `${row[0]}: ${row[1]}`).join('\n');

  if (!FORM_ENDPOINT) {
    finish('Preview mode: nothing was sent', 'The form is not connected to an inbox yet. This is what it would send:', summary);
    return;
  }
  send.disabled = true;
  send.textContent = 'Sending…';
  try {
    const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(res.status);
    finish('Thank you, your request has been sent', 'We will be in touch about your website.');
  } catch {
    error.textContent = 'Sorry, that did not send. Please try again.';
    send.disabled = false;
    send.textContent = 'Request my free quote';
  }
});

show(0);
$('#year').textContent = new Date().getFullYear();
