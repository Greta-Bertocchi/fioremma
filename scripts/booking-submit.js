// Run the booking logic only after the HTML document is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get references to the booking form and the confirmation message container
    const bookingForm = document.getElementById('booking-form');
    const confirmBooking = document.getElementById('confirm-booking');

    // Handle form submission
    bookingForm.addEventListener('submit', (event) => {
        // Prevent default browser submission and page reload
        event.preventDefault();

        // Read and clean user input values safely
        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const day = document.getElementById('day')?.value || '';

        // Hide the form and display the personalized confirmation message
        bookingForm.classList.add('is-hidden');
        confirmBooking.textContent = `Thank you, ${name}! Your booking for ${day} has been received. A confirmation email will be sent to ${email}.`;
        confirmBooking.classList.remove('is-hidden');
    });
});