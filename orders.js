// ✅ Task 1: Create the Order System
let orders = [
  ["Latte", "Tea", "Espresso"],         // drinks
  ["Croissant", "Muffin", "Bagel"]      // pastries
];

// ✅ Task 2: Log the number of drinks and number of pastries
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);

// ✅ Task 3: Access Orders Using Bracket Notation (hardcoded)
console.log("First drink:", orders[0][0]);            // Latte
console.log("Last pastry:", orders[1][2]);            // Bagel
console.log("Second drink:", orders[0][1]);           // Tea

// ✅ Task 4: Access Orders Dynamically with Variables
let drinkIndex = 2;
let pastryIndex = 0;
console.log("Dynamic drink access:", orders[0][drinkIndex]);   // Espresso
console.log("Dynamic pastry access:", orders[1][pastryIndex]); // Croissant

// ✅ Task 5: Loop through all drink orders dynamically
console.log("All drink orders:");
for (let i = 0; i < orders[0].length; i++) {
  console.log(orders[0][i]);
}

// ✅ Task 6: Add a new drink order dynamically and log updated length
orders[0].push("Flat White");
console.log("Updated number of drinks:", orders[0].length);

// Declare variables and use them to access orders dynamically
let newDrinkIndex = orders[0].length - 1;  // Last index after push
let pastrySecondIndex = 1;
console.log("Newly added drink:", orders[0][newDrinkIndex]);     // Flat White
console.log("Second pastry:", orders[1][pastrySecondIndex]);     // Muffin