import * as yup from 'yup';
import EMAIL_PATTERN from '../emailPattern';

// What sign-up used to run; only safe on short inputs.
const previousSchema = yup.string().required().email()
  // eslint-disable-next-line no-useless-escape
  .matches(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/);

// Linear matching takes well under 1 ms here; the previous checks don't finish.
const MAX_MATCH_MS = 100;

const VALID = [
  'john@example.com',
  'john.smith@example.com',
  'John.Smith@Example.COM',
  'john-smith@example.co.uk',
  'john_smith99@sub.example.org',
  'a@b.io',
  'first.last-name@my-company.travel.com',
  'john@9example.com',
  'john@a.9b.com',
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
  'john@_example.com',
  'john@example.c9',
  'john@example.co_',
  'john@x.9om',
];

describe('EMAIL_PATTERN', () => {
  it.each(VALID)('accepts %s', (email) => {
    expect(EMAIL_PATTERN.test(email)).toBe(true);
  });

  it.each(INVALID)('rejects %j', (email) => {
    expect(EMAIL_PATTERN.test(email)).toBe(false);
  });

  it('accepts exactly what the previous checks accepted', () => {
    [...VALID, ...INVALID].forEach((email) => {
      expect(EMAIL_PATTERN.test(email)).toBe(previousSchema.isValidSync(email));
    });
  });

  it.each([
    ['a long local part with no @', `${'a'.repeat(10000)}!`],
    ['many dotted labels', `a@${'a.'.repeat(5000)}!`],
    ['many dotted labels ending in a valid TLD', `a@${'a.'.repeat(5000)}aa`],
    ['many dotted labels ending in a digit', `a@${'a.'.repeat(5000)}a9`],
    ['many separators before @', `${'a.'.repeat(5000)}a-!@b.com`],
  ])('handles %s quickly', (_, email) => {
    const start = Date.now();
    EMAIL_PATTERN.test(email);
    expect(Date.now() - start).toBeLessThan(MAX_MATCH_MS);
  });
});
