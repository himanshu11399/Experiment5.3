import mongoose from "mongoose";

const variantSchema = new mongoose.Schema({
  color: String,
  size: String,
  stock: Number
});

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  variants: [variantSchema]
});

const Product = mongoose.model("Product", productSchema);

(async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/mydatabase");

    await Product.deleteMany({}); // clear old data
    await Product.insertMany([
      {
        name: "Classic T-Shirt",
        price: 19.99,
        category: "Apparel",
        variants: [
          { color: "Red", size: "M", stock: 50 },
          { color: "Blue", size: "L", stock: 35 }
        ]
      }
    ]);

    const apparelProducts = await Product.find({ category: "Apparel" });
    const blackVariants = await Product.find({ "variants.color": "Black" });

    console.log("Apparel Products:", JSON.stringify(apparelProducts, null, 2));
    console.log("Black Variants:", JSON.stringify(blackVariants, null, 2));
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.connection.close();
  }
})();
