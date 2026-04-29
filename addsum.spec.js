const { test, expect } = require('@playwright/test');

test('math calculator adds numbers', async () => {
  function mathCalculator(a, b) {
    return a + b;
  }

  const result = mathCalculator(2, 3);
  console.log(result); // 5
  expect(result).toBe(5);
});
