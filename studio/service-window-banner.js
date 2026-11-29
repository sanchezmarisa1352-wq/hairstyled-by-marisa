import {limitedBooking} from './service-window.js';

if (!limitedBooking()) {
  for (const notice of document.querySelectorAll('[data-service-window]')) {
    notice.textContent = 'The full service menu is open for booking.';
  }
  const menu = document.querySelector('.menu-accordion');
  const fullMenu = document.getElementById('full-service-menu');
  if (menu && fullMenu) menu.replaceChildren(fullMenu.content.cloneNode(true));
}
