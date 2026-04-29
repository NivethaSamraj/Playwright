
const { test } = require('@playwright/test');

test('anonymous function multiplication', async () => {

  const multiply = function(a, b) {
    return a * b;
  };


  const result = multiply(6, 7);


  console.log("Multiplication result:", result);
});
