/* Fills the page from js/config.js and runs the menu and quote form. */
(function () {
  const ICONS = {
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    sprout: '<path d="M12 21v-9M12 12C12 7 9 5 4 5c0 5 3 7 8 7ZM12 14c0-4 3-6 8-6 0 4-3 6-8 6ZM7 21h10"/>',
    tree: '<path d="M12 21v-6M12 15a6 6 0 0 1-3-11 4 4 0 0 1 6 0 6 6 0 0 1-3 11ZM8 21h8"/>',
    leaf: '<path d="M20 4C10 4 5 9 5 15a5 5 0 0 0 5 5c7 0 10-7 10-16ZM4 21 14 10"/>',
    wash: '<path d="M7 3s4 4.5 4 7.5a4 4 0 0 1-8 0C3 7.500 7 3 7 3ZM17 9s3.500 4 3.500 6.500a3.500 3.500 0 0 1-7 0C13.500 13 17 9 17 9ZM3 21h18"/>',
    weed: '<circle cx="12" cy="7" r="2"/><path d="M12 5V3M12 11V9M10 7H8M16 7h-2M12 11v10M12 17c-4 0-6-2-6-5 4 0 6 2 6 5ZM12 19c4 0 6-2 6-5-4 0-6 2-6 5Z"/>',
    lawn: '<path d="M3 20h18M6 20c0-5-1-8-3-10M9 20c0-6 1-11 3-15 2 4 3 9 3 15M18 20c0-5 1-8 3-10"/>',
    rocks: '<path d="M2 20l3-7 5-2 4 4 1 5ZM15 20l-1-7 4-3 4 5v5ZM2 20h20"/>',
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  const render = (name, html) => $$(`[data-render="${name}"]`).forEach((el) => { el.innerHTML = html; });

  $$("[data-icon]").forEach((el) => { el.setAttribute("viewBox", "0 0 24 24"); el.innerHTML = ICONS[el.dataset.icon]; });
  $("#year").textContent = new Date().getFullYear();

  render("services", CONFIG.services.map((s) => `
    <li class="card service p-7">
      <span class="service-icon">${icon(s.icon)}</span>
      <h3>${esc(s.name)}</h3>
      <p class="mt-3 text-[#666666]">${esc(s.text)}</p>
    </li>`).join("") + `
    <li class="quote-card p-7">
      <h3>Not sure what you need?</h3>
      <p class="mt-3">Describe the job and we&rsquo;ll give you a free quote.</p>
      <a class="btn btn-primary mt-6 self-start" href="#contact">Get a Free Quote</a>
    </li>`);

  render("work", CONFIG.work.map((w) => `
    <li>
      <figure class="work">
        ${w.src
          ? `<img src="${esc(w.src)}" alt="${esc(w.alt)}" loading="lazy">`
          : `<div class="work-empty">${icon(w.icon)}<span>Photo to follow</span></div>`}
        <figcaption><span class="font-semibold">${esc(w.title)}</span>${w.src ? '<span class="note">Illustrative</span>' : ""}</figcaption>
      </figure>
    </li>`).join(""));

  render("reviews", CONFIG.reviews.length
    ? CONFIG.reviews.map((r) => `
    <li class="card flex flex-col p-7">
      <blockquote class="grow text-lg">&ldquo;${esc(r.text)}&rdquo;</blockquote>
      <p class="mt-7 font-semibold">${esc(r.author)}</p>
      <p class="note">${esc(r.area)}</p>
    </li>`).join("")
    : [1, 2, 3].map(() => `
    <li class="review-empty p-7">
      <p class="label">Review placeholder</p>
      <p class="mt-4 text-[#666666]">[Customer review &ndash; to be added]</p>
      <p class="note mt-6">[Customer name and area]</p>
    </li>`).join(""));

  render("areas", CONFIG.areas.map((a) => `<li class="tag">${esc(a)}</li>`).join(""));
  render("options", '<option value="">Choose a service</option>' +
    CONFIG.services.map((s) => `<option>${esc(s.name)}</option>`).join("") + "<option>Something else</option>");

  if (CONFIG.email) render("email", `<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`);
  if (CONFIG.hours.length) {
    render("hours", CONFIG.hours.map(([day, time]) => `<div><span>${esc(day)}</span><span>${esc(time)}</span></div>`).join(""));
  }

  // Mobile menu
  const button = $(".menu-button");
  const menu = $("#mobile-menu");
  const setMenu = (open) => { menu.hidden = !open; button.setAttribute("aria-expanded", String(open)); };
  button.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); button.focus(); }
  });

  // Quote form. It sends only when CONFIG.formEndpoint is set.
  const form = $("#quote-form");
  const submit = form.querySelector('[type="submit"]');
  const status = $("#form-status");
  const say = (message) => { status.textContent = message; status.focus(); };
  if (CONFIG.formEndpoint) $$("[data-preview-only]").forEach((el) => el.remove());

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!CONFIG.formEndpoint) {
      say("Thank you. This is a website preview, so your enquiry has NOT been sent. Please call 020 7946 0182 for a free quote.");
      return;
    }
    submit.disabled = true;
    try {
      const response = await fetch(CONFIG.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(response.status);
      form.reset();
      say("Thank you. Your enquiry has been sent.");
    } catch (error) {
      say("Sorry, your enquiry could not be sent. Please call 020 7946 0182.");
    }
    submit.disabled = false;
  });
})();
