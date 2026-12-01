// Every separator is mandatory, so each input splits into segments only one way.
// Making one optional again (e.g. `[.-]?`) brings back exponential backtracking,
// which on Hermes throws "Maximum regex stack depth reached" and crashes sign-up.
const EMAIL_PATTERN = /^\w+(?:[.-]\w+)*@\w+(?:[.-]\w+)*\.\w{2,3}$/;

export default EMAIL_PATTERN;
