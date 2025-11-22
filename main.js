const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
});

// Send Message Logic
const sendMessageBtn = document.getElementById('send-message-btn');
sendMessageBtn.addEventListener('click', () => {
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;
    const message = document.getElementById('message').value;

    const whatsappMessage = `Name: ${firstName} ${lastName}%0AEmail: ${email}%0AMobile: ${mobile}%0AMessage: ${message}`;
    const whatsappUrl = `https://wa.me/919007062180?text=${whatsappMessage}`;

    window.open(whatsappUrl, '_blank');
});