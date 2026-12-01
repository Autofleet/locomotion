import EMAIL_PATTERN from '../emailPattern';

// The pattern this replaced; only safe to run on short inputs.
// eslint-disable-next-line no-useless-escape
const PREVIOUS_PATTERN = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

// Linear matching takes well under 1 ms here; the previous pattern doesn't finish.
const MAX_MATCH_MS = 100;

const VALID = [
  'john@example.com',
  'john.smith@example.com',
  'john-smith@example.co.uk',
  'john_smith99@sub.example.org',
  'a@b.io',
  'first.last-name@my-company.travel.com',
];

const INVALID = [
  '',
  'john',
  'john@',
  '@example.com',
  'john@example',
  'john@example.c',
  'john@example.comm',
  'john..smith@example.com',
  '.john@example.com',
  'john.@example.com',
  'john@-example.com',
  'john@example..com',
  'john@example.com.',
  'john smith@example.com',
  'john+tag@example.com',
  'john@@example.com',
];

describe('EMAIL_PATTERN', () => {
  it.each(VALID)('accepts %s', (email) => {
    expect(EMAIL_PATTERN.test(email)).toBe(true);
  });

  it.each(INVALID)('rejects %j', (email) => {
    expect(EMAIL_PATTERN.test(email)).toBe(false);
  });

  it('accepts exactly what the previous pattern accepted', () => {
    [...VALID, ...INVALID].forEach((email) => {
      expect(EMAIL_PATTERN.test(email)).toBe(PREVIOUS_PATTERN.test(email));
    });
  });

  it.each([
    ['a long local part with no @', `${'a'.repeat(10000)}!`],
    ['many dotted labels', `a@${'a.'.repeat(5000)}!`],
    ['many dotted labels ending in a valid-looking TLD', `a@${'a.'.repeat(5000)}a9`],
    ['many separators before @', `${'a.'.repeat(5000)}a-!@b.com`],
  ])('handles %s quickly', (_, email) => {
    const start = Date.now();
    EMAIL_PATTERN.test(email);
    expect(Date.now() - start).toBeLessThan(MAX_MATCH_MS);
  });
});
