/**
 * The one URL everything shares.
 *
 * Deploy the Apps Script web app, then paste its /exec URL here and commit.
 * It appears in exactly this one place so the four pages cannot drift apart.
 */
// Since Dec 2026 the pages talk to the fast front on Quest's server, which answers repeat reads from a cache and passes
// every write straight to the Apps Script web app below (Google Sheets stay the source of truth). To go back, swap the
// two lines. The Apps Script deployment itself is unchanged and is still what saves everything.
export const API_URL = 'https://apps.qws.boats/st/exec';
// export const API_URL = 'https://script.google.com/macros/s/AKfycbymdkDzzQT3iSQD7hm9tXljyHty7Z4KvEStsiWPm-Vi3sMpn-yLudM5g8ONfl_jJo3J/exec';

/** Where these pages are served from. Used to build the printed QR link. */
export const SITE_URL = 'https://questws.github.io/servicetracker';

export const SHOP = {
  name: 'Quest Watersports',
  phone: '(815) 433-2200',
  address: '1800 N 2871st Rd, Ottawa, IL 61350',
};
