import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { User } from "../src/models/user.model.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

async function createReviewer() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.error("MONGO_URL not found in .env");
    process.exit(1);
  }

  await mongoose.connect(mongoUrl);
  console.log("Connected to MongoDB");

  const email = "reviewer@greenfibre.org";
  const password = "GreenFibre@Review2026";

  let user = await User.findOne({ email });
  if (user) {
    user.full_name = "Google Play Reviewer";
    user.fullName = "Google Play Reviewer";
    user.phone = "9876543210";
    user.password = password;
    user.isVerified = true;
    user.role = "user";
    user.accountType = "B2C";
    await user.save();
    console.log("Updated existing reviewer account:", email);
  } else {
    user = new User({
      full_name: "Google Play Reviewer",
      fullName: "Google Play Reviewer",
      email,
      phone: "9876543210",
      password,
      isVerified: true,
      role: "user",
      accountType: "B2C",
    });
    await user.save();
    console.log("Created new reviewer account:", email);
  }

  await mongoose.disconnect();
  console.log("SUCCESS: Reviewer credentials ready:");
  console.log("Email: reviewer@greenfibre.org");
  console.log("Password: GreenFibre@Review2026");
}

createReviewer().catch((err) => {
  console.error("Failed to create reviewer account:", err);
  process.exit(1);
});

