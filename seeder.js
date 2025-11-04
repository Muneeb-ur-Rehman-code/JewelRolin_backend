const mongoose = require("mongoose");
const dotenv = require("dotenv");
const slugify = require("slugify");
const User = require("./Models/User");
const Product = require("./Models/product");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    // ❌ Don't hash manually, let Mongoose pre('save') handle it
    const adminUser = new User({
      name: "Admin User",
      email: "admin@example.com",
      password: "admin123", // plain password
      role: "admin",
    });
    await adminUser.save();

    const sampleProducts = [
      {
        name: "Diamond Necklace",
        description: "Elegant diamond necklace for special occasions.",
        price: 249.99,
        category: "Necklaces",
        image:
          "https://res.cloudinary.com/demo/image/upload/v1690000000/diamond_necklace.jpg",
      },
      {
        name: "Gold Ring",
        description: "24k gold ring with premium finish.",
        price: 129.99,
        category: "Rings",
        image:
          "https://res.cloudinary.com/demo/image/upload/v1690000000/gold_ring.jpg",
      },
      {
        name: "Silver Earrings",
        description: "Beautiful handcrafted silver earrings.",
        price: 79.99,
        category: "Earrings",
        image:
          "https://res.cloudinary.com/demo/image/upload/v1690000000/silver_earrings.jpg",
      },
    ];

    const products = sampleProducts.map((p) => ({
      ...p,
      slug: slugify(p.name, { lower: true }),
      images: [p.image],
      user: adminUser._id,
      stock: 10,
    }));

    await Product.insertMany(products);

    console.log("✅ Data Imported Successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error importing data:", error);
    process.exit(1);
  }
};

importData();
