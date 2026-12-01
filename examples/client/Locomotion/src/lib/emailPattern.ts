// Accepts exactly what sign-up used to: the previous pattern AND yup 0.28's `.email()`.
// Both of those backtracked exponentially on long invalid input, which on Hermes throws
// "Maximum regex stack depth reached" and crashes sign-up, so don't add `.email()` back.
//
// Every separator is mandatory, so each input splits into segments only one way;
// making one optional again (e.g. `[.-]?`) brings the backtracking back.
// The two lookaheads and the final `[a-z]` are the rules `.email()` added on top:
// the domain starts with a letter or digit, some dot in it has a letter or digit
// before and a letter after, and the address ends with a letter.
const EMAIL_PATTERN = /^\w+(?:[.-]\w+)*@(?=[a-z0-9])(?=[\w.-]*[a-z0-9]\.[a-z])\w+(?:[.-]\w+)*\.\w{1,2}[a-z]$/i;

export default EMAIL_PATTERN;
