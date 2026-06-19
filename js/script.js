const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.querySelector('input[name="name"]').value.trim();
    const email = contactForm.querySelector('input[name="email"]').value.trim();
    const project = contactForm.querySelector('textarea[name="project"]').value.trim();

    if (!name || !email || !project) {
      alert('Please fill in your name, email, and project message before sending.');
      return;
    }

    alert('Thank you, ' + name + '! Your message has been prepared for sending.');
    contactForm.reset();
  });
}
