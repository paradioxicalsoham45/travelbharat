require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("./models/Admin");

async function run() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ chars) in .env");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);

  let admin = await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (admin) {
    admin.password = ADMIN_PASSWORD; // re-hashed on save
    admin.name = ADMIN_NAME || admin.name;
    await admin.save();
    console.log("Admin already existed. Password updated.");
  } else {
    await Admin.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
    });
    console.log("Admin created.");
  }

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
