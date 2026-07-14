import bcrypt from "bcryptjs";
import db from "../src/config/database";

const seedUsers = async () => {
  try {
    console.log("🌱 Starting user seeding...");

    // Hash passwords
    const adminHash = await bcrypt.hash("admin123", 10);
    const operatorHash = await bcrypt.hash("operator123", 10);
    const viewerHash = await bcrypt.hash("viewer123", 10);

    // Clear existing users (optional)
    await db.execute("DELETE FROM users WHERE email IN (?, ?, ?)", [
      "admin@kampus.ac.id",
      "operator@kampus.ac.id",
      "viewer@kampus.ac.id",
    ]);

    // Insert test users
    await db.execute(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      ["Admin User", "admin@kampus.ac.id", adminHash, "admin"]
    );

    await db.execute(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      ["Operator User", "operator@kampus.ac.id", operatorHash, "operator"]
    );

    await db.execute(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      ["Viewer User", "viewer@kampus.ac.id", viewerHash, "viewer"]
    );

    console.log("✅ User seeding completed successfully!");
    console.log("\n📝 Test Credentials:");
    console.log("├─ Admin: admin@kampus.ac.id / admin123");
    console.log("├─ Operator: operator@kampus.ac.id / operator123");
    console.log("└─ Viewer: viewer@kampus.ac.id / viewer123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

seedUsers();
