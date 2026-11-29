import {localDay} from './client.js';

export const limitedBooking = () => localDay() < '2027-05-01';
export const isWashBlowDryStyle = item => item.name.startsWith('Wash, Blow Dry & Style — ');
export const limitedBookingNotice = 'Open for Wash, Blow Dry & Style. More services coming May 2027.';
