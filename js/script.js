/*=========================toggle icon navbar====================*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Close the menu on any link click, even when the page is already at that section and does not scroll
navbar.addEventListener('click', event => {
    if (event.target.closest('a')) {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }
});



/*=========================Scroll Sections Active Link====================*/

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top <= offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // The last section can be too short to scroll up to the header, so highlight it at the page bottom
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        navLinks.forEach(link => link.classList.remove('active'));
        navLinks[navLinks.length - 1].classList.add('active');
    }

    /*=========================Sticky Navbar====================*/
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    /*=========================remove toggle icon and navbar when click navbar link(scroll)====================*/
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

/*=========================Contact Form====================*/
// There is no server, so the form opens the visitor's email app with every field filled in.
const contactForm = document.querySelector('#contact-form');

contactForm.addEventListener('submit', event => {
    event.preventDefault();

    const data = new FormData(contactForm);
    const field = name => data.get(name).trim();

    const details = ['Name: ' + field('name'), 'Email: ' + field('email')];
    if (field('phone')) {
        details.push('Mobile: ' + field('phone'));
    }

    // Email links need CRLF line breaks, and spaces as %20 rather than +
    const body = (details.join('\n') + '\n\n' + field('body')).replace(/\r?\n/g, '\r\n');
    const address = contactForm.getAttribute('action');

    window.location.href = address
        + '?subject=' + encodeURIComponent(field('subject'))
        + '&body=' + encodeURIComponent(body);

    contactForm.querySelector('.form-status').textContent =
        'Your email app should open with the message ready. Press send there to finish. '
        + 'If nothing opens, write to ' + address.replace('mailto:', '') + '.';
});

/*=========================Scroll NaRevealvbar====================*/
ScrollReveal({
    // reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', {origin: 'top'});
ScrollReveal().reveal('.home-img, .services-container, .project-card, .contact-form', {origin: 'bottom'});
ScrollReveal().reveal('.home-content h1, .about-img', {origin: 'left'});
ScrollReveal().reveal('.home-content p, .about-content', {origin: 'right'});

/*=========================Typed JS====================*/
const typed = new Typed('.multiple-text', {
    strings: ['Principal Engineer', 'Cloud & Microservices Architect', 'Tech Lead', 'Full Stack Engineer', 'AI Solutions Builder', 'System Design Specialist'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
})