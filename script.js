// Menu toggle
const menuButton = document.getElementById('menu-button');
const navLinks = document.getElementById('nav-links');

function toggleMenu() {
  navLinks.classList.toggle('open');
  const isExpanded = navLinks.classList.contains('open');
  menuButton.setAttribute('aria-expanded', isExpanded);
  menuButton.innerHTML = isExpanded ? '✕' : '☰';
}

// Close when link clicked (mobile)
if (navLinks){
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) toggleMenu();
    });
  });
}

if (menuButton) menuButton.addEventListener('click', toggleMenu);

// Scroll progress bar
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY || window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = percent + '%';
});

// Form handling
const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');

if (contactForm) {
  contactForm.addEventListener('submit', function(event){
    event.preventDefault();
    const nameInput = document.getElementById('name').value.trim();
    const emailInput = document.getElementById('email').value.trim();

    if (!nameInput || !emailInput) {
      messageDiv.textContent = 'Please fill out the required fields.';
      messageDiv.style.color = 'tomato';
      return;
    }

    // Simple email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput)) {
      messageDiv.textContent = 'Please enter a valid email address.';
      messageDiv.style.color = 'tomato';
      return;
    }

    // Mock submission: show thank-you and reset
    messageDiv.textContent = 'Thank you for your message! I will be in touch shortly.';
    messageDiv.style.color = 'lightgreen';
    contactForm.reset();
  });
}

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();
