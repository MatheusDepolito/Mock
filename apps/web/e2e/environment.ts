/** Where the offline suite runs; ports 3000 and 3333 stay free for development. */
export const WEB_PORT = 3100;
export const WEB_ORIGIN = `http://127.0.0.1:${WEB_PORT}`;
/** A host that does not exist: every API response comes from `page.route`. */
export const API_ORIGIN = 'http://api.invalid';
