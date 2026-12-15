// Theme toggle
const themeButton = document.querySelector('#theme');
themeButton.addEventListener('click', () => {
    const light = document.documentElement.classList.toggle('light');
    themeButton.textContent = light ? 'Dark mode' : 'Light mode';
    themeButton.setAttribute('aria-pressed', String(light));
});

// Project category filters
const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
filters.forEach(button => {
    button.addEventListener('click', () => {
        filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        projects.forEach(project => {
            project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter;
        });
    });
});

// Reading progress and back-to-top control
const progress = document.querySelector('#reading-progress');
const topButton = document.querySelector('#top');
function updateScroll() {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${distance > 0 ? Math.min(100, window.scrollY / distance * 100) : 0}%`;
    topButton.hidden = window.scrollY < 400;
}
window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'auto' }));

// Contact form: validate and prepare an email draft, no backend required.
const form = document.querySelector('#contact-form');
form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get('topic'));
    const body = encodeURIComponent(`Name: ${data.get('sender')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    document.querySelector('#form-status').textContent = 'Opening your email app. Review and send the draft there.';
    window.location.href = `mailto:dinkarkr01p@gmail.com?subject=${subject}&body=${body}`;
});
form.addEventListener('reset', () => {
    document.querySelector('#form-status').textContent = 'This form opens your email app; it does not send automatically.';
});

// ===== MOBILE NAVIGATION =====

const mobileNav = document.querySelector("nav");
const mobileLinks = document.querySelector(".navlinks");

const menuToggle = document.createElement("button");

menuToggle.id = "menu-toggle";
menuToggle.type = "button";
menuToggle.textContent = "☰";

mobileLinks.id = "mobile-navigation";

menuToggle.setAttribute("aria-label", "Open menu");
menuToggle.setAttribute("aria-expanded", "false");
menuToggle.setAttribute("aria-controls", "mobile-navigation");

mobileNav.appendChild(menuToggle);
mobileNav.classList.add("mobile-ready");

function closeMobileMenu() {
    mobileLinks.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
}

menuToggle.addEventListener("click", () => {
    const isOpen = mobileLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );
});

mobileLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMobileMenu();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
        closeMobileMenu();
    }
});
