const assert = require('node:assert/strict');

const {
  validateRecommendationInput
} = require('../utils/validation');

const cases = [
  {
    name: 'accept valid movie preference',
    body: { userInput: 'science fiction movies' },
    expected: true
  },
  {
    name: 'reject empty string',
    body: { userInput: '' },
    expected: false
  },
  {
    name: 'reject whitespace-only string',
    body: { userInput: '   ' },
    expected: false
  },
  {
    name: 'reject missing userInput',
    body: {},
    expected: false
  },
  {
    name: 'reject numeric userInput',
    body: { userInput: 123 },
    expected: false
  },
  {
    name: 'reject array request body',
    body: [],
    expected: false
  },
  {
    name: 'reject missing request body',
    body: undefined,
    expected: false
  }
];

for (const test of cases) {
  assert.equal(
    validateRecommendationInput(test.body),
    test.expected,
    test.name
  );
  console.log(`PASS: ${test.name}`);
}

console.log(`${cases.length} validation tests passed.`);
