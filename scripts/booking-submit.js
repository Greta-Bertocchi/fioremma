// Run the booking logic only after the HTML document is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    const confirmBooking = document.getElementById('confirm-booking');

    // Hide confirmation box until a booking is submitted
    if (confirmBooking) {
        confirmBooking.style.display = 'none';
    }

    // Handle form submission
    bookingForm?.addEventListener('submit', (event) => {
        event.preventDefault();

        // Read and clean input values
        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const day = document.getElementById('day')?.value || '';

        // Hide form and show confirmation message
        bookingForm.style.display = 'none';
        if (confirmBooking) {
            confirmBooking.textContent = `Thank you, ${name}! Your booking for ${day} has been received. A confirmation email will be sent to ${email}.`;
            confirmBooking.style.display = 'block';
        }
    });
});