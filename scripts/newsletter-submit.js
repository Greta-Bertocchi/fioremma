document.getElementById('newsletter-form').addEventListener('submit', handleNewsletterSubmit);

function handleNewsletterSubmit(event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const email = document.getElementById('newsletter-email').value;
    const newsletterMsg = document.getElementById('newsletter-msg');

    newsletterMsg.textContent = `Thank you for stepping into our world! You'll hear all about our next blooms at ${email} soon.`;

}


