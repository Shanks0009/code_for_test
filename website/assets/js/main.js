// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');

if (navToggleButton && primaryNav) {
	navToggleButton.addEventListener('click', () => {
		const isOpen = primaryNav.classList.toggle('open');
		navToggleButton.setAttribute('aria-expanded', String(isOpen));
	});
}

// Smooth scroll for in-page links
document.addEventListener('click', (event) => {
	const target = event.target;
	if (target instanceof Element && target.matches('a[href^="#"]')) {
		const href = target.getAttribute('href');
		if (!href || href === '#') return;
		const destination = document.querySelector(href);
		if (destination) {
			event.preventDefault();
			destination.scrollIntoView({ behavior: 'smooth', block: 'start' });
			primaryNav?.classList.remove('open');
			navToggleButton?.setAttribute('aria-expanded', 'false');
		}
	}
});

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Simple contact form handler
const contactForm = document.getElementById('contact-form');
const statusEl = document.querySelector('.form-status');

if (contactForm instanceof HTMLFormElement && statusEl) {
	contactForm.addEventListener('submit', async (e) => {
		e.preventDefault();
		statusEl.textContent = 'Sending…';
		const formData = new FormData(contactForm);
		const payload = Object.fromEntries(formData.entries());

		// Simulate async submit
		await new Promise((r) => setTimeout(r, 700));
		// Typically here you would POST to your backend endpoint
		// await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });

		statusEl.textContent = 'Thanks! We will get back to you soon.';
		contactForm.reset();
	});
}