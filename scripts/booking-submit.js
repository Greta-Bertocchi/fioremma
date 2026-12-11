//Function waits for document to be fully loaded before searching for elements
document.addEventListener('DOMContentLoaded', () => {
    const bookingIntro = document.getElementById('booking-intro');
    const bookingForm = document.getElementById('booking-form');
    const confirmBooking = document.getElementById('confirm-booking');
    const confirmText = document.getElementById('confirm-booking-text');

    //as page opens confirm box is hidden
    if (confirmBooking) {
        confirmBooking.style.display = 'none';
    }

    //Detecting is user clicks on "submit"
    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault();

        //reads the data inserted and removes empty spaces
        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const day = document.getElementById('day')?.value || '';

        //hides introduction and form to display confirmation
        if (bookingIntro) bookingIntro.style.display = 'none';
        bookingForm.style.display = 'none';

        //inserts personalized message and shows confirmation
        if (confirmBooking && confirmText) {
            confirmText.textContent = `Thank you, ${name}! Your booking for ${day} has been received. A confirmation email will be sent to ${email}.`;
            confirmBooking.style.display = 'block';
        }
    });
});