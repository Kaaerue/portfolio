
// Smooth navigation
document.querySelectorAll('nav a, .link').forEach(link => {
    link.addEventListener('click', event => {
        const target = link.getAttribute('href');

        if (target && target.startsWith('#')) {
            const section = document.querySelector(target);

            if (section) {
                event.preventDefault();

                section.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Current year
const footer = document.querySelector('footer p');

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Kaaerue. Built with care.`;
}
