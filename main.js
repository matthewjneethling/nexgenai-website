// Anti-clickjacking: if another site loads this page inside a frame, break out of it
if (window.top !== window.self) {
  try { window.top.location.replace(window.location.href); } catch (e) { document.documentElement.textContent = ""; }
}

// Mobile menu, footer year and the Calendly loader (no inline scripts, so the
// security policy can block any script that is not from this site or Calendly)
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    const setOpen = (open) => {
      links.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", () => setOpen(!links.classList.contains("open")));
    // Escape closes the menu and returns focus to the button
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && links.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    // Choosing a link closes the menu (also for links to a section on this page)
    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Booking page: the Calendly calendar loads straight away
  if (document.getElementById("calendly-widget")) {
    const s = document.createElement("script");
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.async = true;
    document.body.appendChild(s);

    // As soon as Calendly confirms a booking, open the post-booking page.
    // Only messages from Calendly itself count, and nothing personal is passed on.
    window.addEventListener("message", (e) => {
      if (e.origin !== "https://calendly.com") return;
      if (!e.data || e.data.event !== "calendly.event_scheduled") return;
      window.location.assign("booked.html");
    });
  }

  // Gentle fade-in as each section scrolls into view (Emil Kowalski: ease-out, short, once).
  // Skipped for visitors who turn animations off; without JavaScript everything simply shows.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    const items = document.querySelectorAll("main > section:not(.hero):not(.page-hero) .wrap");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return; // already on screen: never hide it
      el.classList.add("reveal");
      io.observe(el);
    });
  }

});
