require("dotenv").config();

const connectDB = require("./config/db");
const Product = require("./models/product");
const User = require("./models/user");
const bcrypt = require("bcryptjs");

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Product.deleteMany({});

    const adminPassword = "admin123";
    const userPassword = "user123";

    const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);
    const hashedUserPassword = await bcrypt.hash(userPassword, 10);

    const users = await User.insertMany([
      {
        name: "Admin User",
        email: "admin@example.com",
        password: hashedAdminPassword,
        role: "admin",
        verified: true,
      },
      {
        name: "John Doe",
        email: "john@example.com",
        password: hashedUserPassword,
        role: "user",
        verified: true,
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        password: hashedUserPassword,
        role: "user",
        verified: false,
      },
    ]);

    const products = await Product.insertMany([
      {
        name: "Wireless Headphones",
        price: 1299,
        description:
          "Noise-cancelling over-ear headphones with long battery life.",
        category: "Electronics",
        stock: 15,
        imageUrl:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        numReviews: 12,
      },
      {
        name: "Running Shoes",
        price: 2499,
        description:
          "Lightweight sneakers designed for daily running and comfort.",
        category: "Footwear",
        stock: 20,
        imageUrl:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        rating: 4.2,
        numReviews: 8,
      },
      {
        name: "Classic Backpack",
        price: 1799,
        description:
          "Spacious backpack with padded compartments for laptops and books.",
        category: "Accessories",
        stock: 10,
        imageUrl:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        numReviews: 15,
      },
    ]);

    console.log(
      `Seeded ${users.length} users and ${products.length} products.`,
    );
    console.log("Admin login: admin@example.com / admin123");
    console.log("User login: john@example.com / user123");
  } catch (error) {
    console.error("Seed error:", error);
  } finally {
    process.exit(0);
  }
};

seedData();
