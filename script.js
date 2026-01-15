// Task 1: Flexible String Manipulation with Functions

function formatFullName(firstName, lastName) {

  // Checks if first name or last name is missing
  if (!firstName || !lastName) {
    return "Invalid name input."
  }

  console.log(formatFullName("john", "")); // Invalid name input.

  let formattedFirstName =
    firstName.charAt(0).toUpperCase() +
    firstName.slice(1).toLowerCase();

  let formattedLastName =
    lastName.charAt(0).toUpperCase() +
    lastName.slice(1).toLowerCase();

  return formattedLastName + ", " + formattedFirstName;
}

console.log(formatFullName("john", "doe")); // Doe, John

// Task 2: Mathematical Operations with Multiple Parameters

function calculateTotalCost(price, quantity, taxRate) {

  // Checks for valid numbers
  if (
    typeof price !== "number" || isNaN(price) ||
    typeof quantity !== "number" || isNaN(quantity) ||
    typeof taxRate !== "number" || isNaN(taxRate)
  ) {
    return "Invalid input."
  }

  let subtotal = price * quantity;

  // Task 4: Refactoring for Reusability

  // Apply Discount only if Provided

  if (typeof discount === "number" && !isNaN(discount)) {
    subtotal = subtotal - discount;
  }

  let totalCost = subtotal * (1 + taxRate);
  return totalCost;
}

console.log(calculateTotalCost(10, 2, 0.05)); // 21
console.log(calculateTotalCost("10", 2, 0.05)); // Invalid Input.

// No Discount
console.log(calculateTotalCost(10, 2, 0.05)); // 21

// With Discount
console.log(calculateTotalCost(10, 2, 0.05, 5)); // 15.75

// Task 3: Functions with Conditional Logic

function checkEligibility(age, isEmployed) {
  if (age > 18 && isEmployed) {
    return "Eligible";
  } else if (age > 18 && !isEmployed) {
    return "Conditionally eligible";
  } else {
    return "Not eligible";
  }
}

console.log(checkEligibility(25, true)); // Eligible
console.log(checkEligibility(25, false)); // Conditionally Eligible
console.log(checkEligibility(18, true)); // Not Eligible
console.log(checkEligibility(17, false)); // Not Eligible

