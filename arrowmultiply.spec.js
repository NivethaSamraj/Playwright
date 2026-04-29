const { test } = require('@playwright/test');

test('arrow function multiplication', async () => {

  const multiply = (a, b) => a * b;

  const result = multiply(6, 4);

  console.log("Multiplication result:", result);
});
