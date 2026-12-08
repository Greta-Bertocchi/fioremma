// Toggle '.scrolled' on #siteHeader past 50px for a blurred light background, subtle shadow, and compact height
window.addEventListener('scroll', function () {
    // Get the header element
    const header = document.getElementById('siteHeader');

    //if vertical scroll of the page goes past 50px from above...
    if (window.scrollY > 50) {
        // Apply high-contrast blurred surface and compact padding while scrolling
        header.classList.add('scrolled');
    //if it is within 50px
    } else {
        // Restore the default transparent top-of-page header style
        header.classList.remove('scrolled');
    }
});