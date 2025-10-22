// connection-test.js
const mongoose = require("mongoose");
require("dotenv").config();

console.log("🔗 Testing MongoDB Atlas connection...");
console.log(
  "URI:",
  process.env.MONGO_URI.replace(/learninguser:([^@]+)/, "learninguser:*****")
);

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ SUCCESS: Connected to MongoDB Atlas!");
    console.log("🎉 Your cloud database is ready!");
    process.exit(0);
  })
  .catch((err) => {
    console.log("❌ FAILED: Could not connect to MongoDB Atlas");
    console.log("Error:", err.message);
    console.log("\n🔧 TROUBLESHOOTING:");
    console.log("1. Check your password in .env file");
    console.log('2. Make sure Network Access allows " anywhere"');
    console.log("3. Wait 5-10 minutes after creating cluster");
    process.exit(1);
  });
