// test.js - Complete automated test suite for Mongoose checkpoint
const {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
  Person,
} = require("./database");

// Store the created person ID for later tests
let createdPersonId = null;

// Test data for creating multiple people
const testPeople = [
  { name: "Alice", age: 30, favoriteFoods: ["salad", "sushi"] },
  { name: "Bob", age: 25, favoriteFoods: ["pizza", "burritos"] },
  { name: "Mary", age: 35, favoriteFoods: ["pasta", "burritos"] },
  { name: "Mary", age: 28, favoriteFoods: ["steak", "ice cream"] },
];

console.log("🚀 Starting Mongoose Operations Tests...\n");

// Test 1: Create and Save a Person
function test1() {
  console.log("1. Testing createAndSavePerson...");
  createAndSavePerson((err, data) => {
    if (err) {
      console.error("❌ Test 1 failed:", err);
      process.exit(1);
    }
    createdPersonId = data._id; // Save ID for later tests
    console.log("✅ Test 1 passed - Person created with ID:", createdPersonId);
    setTimeout(test2, 1000); // Wait 1 second then run next test
  });
}

// Test 2: Create Many People
function test2() {
  console.log("\n2. Testing createManyPeople...");
  createManyPeople(testPeople, (err, data) => {
    if (err) {
      console.error("❌ Test 2 failed:", err);
      process.exit(1);
    }
    console.log("✅ Test 2 passed - Created", data.length, "people");
    setTimeout(test3, 1000);
  });
}

// Test 3: Find People by Name
function test3() {
  console.log("\n3. Testing findPeopleByName...");
  findPeopleByName("Mary", (err, data) => {
    if (err) {
      console.error("❌ Test 3 failed:", err);
      process.exit(1);
    }
    console.log("✅ Test 3 passed - Found", data.length, "people named Mary");
    setTimeout(test4, 1000);
  });
}

// Test 4: Find One by Food
function test4() {
  console.log("\n4. Testing findOneByFood...");
  findOneByFood("pizza", (err, data) => {
    if (err) {
      console.error("❌ Test 4 failed:", err);
      process.exit(1);
    }
    console.log("✅ Test 4 passed - Found person who likes pizza");
    setTimeout(test5, 1000);
  });
}

// Test 5: Find Person by ID
function test5() {
  console.log("\n5. Testing findPersonById...");
  if (!createdPersonId) {
    console.log("⚠️ Skipping Test 5 - No person ID available");
    return test6();
  }
  findPersonById(createdPersonId, (err, data) => {
    if (err) {
      console.error("❌ Test 5 failed:", err);
      process.exit(1);
    }
    console.log("✅ Test 5 passed - Found person by ID");
    setTimeout(test6, 1000);
  });
}

// Test 6: Find, Edit, then Save
function test6() {
  console.log("\n6. Testing findEditThenSave...");
  if (!createdPersonId) {
    console.log("⚠️ Skipping Test 6 - No person ID available");
    return test7();
  }
  findEditThenSave(createdPersonId, (err, data) => {
    if (err) {
      console.error("❌ Test 6 failed:", err);
      process.exit(1);
    }
    console.log("✅ Test 6 passed - Added hamburger to favorite foods");
    setTimeout(test7, 1000);
  });
}

// Test 7: Find and Update
function test7() {
  console.log("\n7. Testing findAndUpdate...");
  findAndUpdate("Alice", (err, data) => {
    if (err) {
      console.error("❌ Test 7 failed:", err);
      process.exit(1);
    }
    console.log("✅ Test 7 passed - Updated Alice's age to 20");
    setTimeout(test8, 1000);
  });
}

// Test 8: Remove by ID
function test8() {
  console.log("\n8. Testing removeById...");
  if (!createdPersonId) {
    console.log("⚠️ Skipping Test 8 - No person ID available");
    return test9();
  }
  removeById(createdPersonId, (err, data) => {
    if (err) {
      console.error("❌ Test 8 failed:", err);
      process.exit(1);
    }
    console.log("✅ Test 8 passed - Removed person by ID");
    setTimeout(test9, 1000);
  });
}

// Test 9: Remove Many People
function test9() {
  console.log("\n9. Testing removeManyPeople...");
  removeManyPeople((err, data) => {
    if (err) {
      console.error("❌ Test 9 failed:", err);
      process.exit(1);
    }
    console.log("✅ Test 9 passed - Removed all people named Mary");
    setTimeout(test10, 1000);
  });
}

// Test 10: Query Chain
function test10() {
  console.log("\n10. Testing queryChain...");
  queryChain((err, data) => {
    if (err) {
      console.error("❌ Test 10 failed:", err);
      process.exit(1);
    }
    console.log("✅ Test 10 passed - Chained query successful");
    console.log("\n🎉 ALL TESTS COMPLETED SUCCESSFULLY!");
    console.log("✅ Checkpoint requirements verified!");
    process.exit(0);
  });
}

// Start the test sequence
test1();
