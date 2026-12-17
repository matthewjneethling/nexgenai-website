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

  // Booking page: Calendly loads only when the visitor chooses to open it (cookie consent)
  const load = document.getElementById("calendly-load");
  if (load) {
    load.addEventListener("click", () => {
      const slot = document.getElementById("calendly-slot");
      const widget = document.createElement("div");
      widget.className = "calendly-inline-widget";
      widget.setAttribute("data-url", "https://calendly.com/nexgenai/discovery-call?primary_color=1f4fd8");
      slot.replaceWith(widget);
      const s = document.createElement("script");
      s.src = "https://assets.calendly.com/assets/external/widget.js";
      s.async = true;
      document.body.appendChild(s);
    });
  }
});
