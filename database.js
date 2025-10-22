// database.js - Updated for Mongoose 7+ (uses async/await)
const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB Atlas database
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Successfully connected to MongoDB Atlas"))
  .catch((err) => console.log("❌ Database connection error:", err));

// Define Person Schema
const personSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // Name is required field
    },
    age: {
      type: Number,
      default: 0, // Default age if not provided
    },
    favoriteFoods: {
      type: [String], // Array of strings
      default: [], // Empty array if not provided
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  }
);

// Create Person Model
const Person = mongoose.model("Person", personSchema);

/**
 * CREATE AND SAVE A RECORD OF A MODEL
 * Creates a single person document and saves it to database
 */
const createAndSavePerson = async (done) => {
  try {
    // Create new person instance
    const person = new Person({
      name: "John Doe",
      age: 25,
      favoriteFoods: ["pizza", "pasta", "sushi"],
    });

    // Save person to database using await
    const data = await person.save();
    console.log("✅ Person saved successfully:", data);
    done(null, data);
  } catch (err) {
    console.error("❌ Error saving person:", err);
    done(err);
  }
};

/**
 * CREATE MANY RECORDS WITH MODEL.CREATE()
 * Creates multiple people at once using array of objects
 */
const createManyPeople = async (arrayOfPeople, done) => {
  try {
    // Create multiple people in single operation
    const data = await Person.create(arrayOfPeople);
    console.log(`✅ Successfully created ${data.length} people`);
    done(null, data);
  } catch (err) {
    console.error("❌ Error creating people:", err);
    done(err);
  }
};

/**
 * USE MODEL.FIND() TO SEARCH YOUR DATABASE
 * Finds all people with given name
 */
const findPeopleByName = async (personName, done) => {
  try {
    // Find all people matching the name
    const data = await Person.find({ name: personName });
    console.log(`✅ Found ${data.length} people named ${personName}`);
    done(null, data);
  } catch (err) {
    console.error("❌ Error finding people by name:", err);
    done(err);
  }
};

/**
 * USE MODEL.FINDOE() TO RETURN SINGLE MATCHING DOCUMENT
 * Finds one person who has specific food in favoriteFoods
 */
const findOneByFood = async (food, done) => {
  try {
    // Find one person who likes the specified food
    const data = await Person.findOne({ favoriteFoods: food });
    console.log("✅ Found person by food preference:", data);
    done(null, data);
  } catch (err) {
    console.error("❌ Error finding person by food:", err);
    done(err);
  }
};

/**
 * USE MODEL.FINDBYID() TO SEARCH DATABASE BY _ID
 * Finds single person by their MongoDB _id
 */
const findPersonById = async (personId, done) => {
  try {
    // Find person by their unique ID
    const data = await Person.findById(personId);
    console.log("✅ Found person by ID:", data);
    done(null, data);
  } catch (err) {
    console.error("❌ Error finding person by ID:", err);
    done(err);
  }
};

/**
 * PERFORM CLASSIC UPDATES BY RUNNING FIND, EDIT, THEN SAVE
 * Finds person by ID, adds hamburger to favoriteFoods, then saves
 */
const findEditThenSave = async (personId, done) => {
  try {
    // Find person by ID first
    const person = await Person.findById(personId);

    if (!person) {
      console.log("❌ No person found with that ID");
      return done(new Error("Person not found"));
    }

    // Add hamburger to favorite foods
    person.favoriteFoods.push("hamburger");

    // Save the updated person
    const updatedPerson = await person.save();
    console.log(
      "✅ Successfully updated person with hamburger:",
      updatedPerson
    );
    done(null, updatedPerson);
  } catch (err) {
    console.error("❌ Error in findEditThenSave:", err);
    done(err);
  }
};

/**
 * PERFORM NEW UPDATES USING MODEL.FINDONEANDUPDATE()
 * Finds person by name and sets their age to 20
 */
const findAndUpdate = async (personName, done) => {
  try {
    // Find by name and update age in single operation
    const updatedPerson = await Person.findOneAndUpdate(
      { name: personName }, // Search criteria
      { age: 20 }, // Update operation
      { new: true } // Return updated document
    );
    console.log("✅ Successfully updated age:", updatedPerson);
    done(null, updatedPerson);
  } catch (err) {
    console.error("❌ Error updating person:", err);
    done(err);
  }
};

/**
 * DELETE ONE DOCUMENT USING MODEL.FINDBYIDANDREMOVE
 * Removes single person by their _id
 */
const removeById = async (personId, done) => {
  try {
    // Find by ID and remove in single operation
    const removedPerson = await Person.findByIdAndDelete(personId);
    console.log("✅ Successfully removed person:", removedPerson);
    done(null, removedPerson);
  } catch (err) {
    console.error("❌ Error removing person:", err);
    done(err);
  }
};

/**
 * DELETE MANY DOCUMENTS WITH MODEL.REMOVE()
 * Removes all people named "Mary" from database
 * Note: In newer Mongoose, use deleteMany() instead of remove()
 */
const removeManyPeople = async (done) => {
  try {
    // Remove all documents matching the criteria
    const result = await Person.deleteMany({ name: "Mary" });
    console.log("✅ Removal result:", result);
    done(null, result);
  } catch (err) {
    console.error("❌ Error removing people:", err);
    done(err);
  }
};

/**
 * CHAIN SEARCH QUERY HELPERS TO NARROW SEARCH RESULTS
 * Finds burrito lovers, sorts by name, limits to 2, hides age
 */
const queryChain = async (done) => {
  try {
    // Chain multiple query methods for precise searching
    const data = await Person.find({ favoriteFoods: "burritos" }) // Find burrito lovers
      .sort({ name: 1 }) // Sort by name ascending
      .limit(2) // Limit to 2 results
      .select("-age") // Exclude age field
      .exec(); // Execute the query

    console.log("✅ Chained query results:", data);
    done(null, data);
  } catch (err) {
    console.error("❌ Error in chained query:", err);
    done(err);
  }
};

// Export all functions for use in other files
module.exports = {
  Person,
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
};
