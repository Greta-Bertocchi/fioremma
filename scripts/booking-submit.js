function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const day = document.getElementById('day').value;

    const confirmBooking = document.getElementById('confirm-booking');
    confirmBooking.textContent = `Thank you, ${name}! Your booking for ${day} has been received. A confirmation email will be sent to ${email}.`;
    confirmBooking.classList.remove('is-hidden');
}

const bookingForm = document.getElementById('booking-form');
bookingForm.addEventListener('submit', handleFormSubmit);
