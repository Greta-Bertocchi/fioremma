/*Constants as references to DOM elements for the function*/
const form = document.getElementById('newsletter-form');
const banner = document.getElementById('thank-you-banner');
const bannerText = document.getElementById('thank-you-text');
const emailInput = document.getElementById('newsletter-email');
let hideBannerTimer = null; /*global variable to set up the timeout

/*I attach a listener to the form so that it intercepts when user clicks"join" button (event):*/
form.addEventListener('submit', (event) => {
/*Prevents the page reloading by default when "join" is clicked*/
  event.preventDefault();

  /*Cuts out possible spaces*/
  const email = emailInput.value.trim(); 
  if (!email) return;

  /*Updates thank you message and shows banner up*/
  if (bannerText) {
    bannerText.textContent = `Thank you for stepping into our world! You'll hear all about our next blooms at ${email} soon.`;
  }
  banner.classList.add('is-visible');

  /*Scrolls smoothly to the beginning of the page*/
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth'
  }); 

  /*Banner disappears automatically after 5 seconds*/

  clearTimeout(hideBannerTimer);
  hideBannerTimer = setTimeout(() => {
    banner.classList.remove('is-visible');
  }, 5000);

  /*Empties form after*/ 
  form.reset();
});


