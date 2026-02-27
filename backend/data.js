const categories = [
  { id: 1, name: "Electronics" },
  { id: 2, name: "Clothing" },
  { id: 3, name: "Home & Garden" },
  { id: 4, name: "Sports" },
  { id: 5, name: "Books" },
  { id: 6, name: "Toys" },
  { id: 7, name: "Health & Beauty" },
  { id: 8, name: "Automotive" },
  { id: 9, name: "Food & Beverages" },
  { id: 10, name: "Office Supplies" },
];

const statuses = ["active", "inactive", "draft"];

const colors = [
  { id: "red", name: "Red" },
  { id: "blue", name: "Blue" },
  { id: "green", name: "Green" },
  { id: "black", name: "Black" },
  { id: "white", name: "White" },
  { id: "yellow", name: "Yellow" },
  { id: "purple", name: "Purple" },
  { id: "orange", name: "Orange" },
  { id: "gray", name: "Gray" },
  { id: "pink", name: "Pink" },
];

const productNames = [
  "Wireless Headphones", "Smart Watch", "Laptop Stand", "USB-C Hub", "Mechanical Keyboard",
  "Cotton T-Shirt", "Denim Jacket", "Running Shoes", "Winter Coat", "Yoga Pants",
  "Garden Hose", "LED Lamp", "Coffee Table", "Plant Pot", "Outdoor Chair",
  "Tennis Racket", "Yoga Mat", "Dumbbells Set", "Bicycle", "Camping Tent",
  "Programming Guide", "Cookbook", "Novel", "History Book", "Science Magazine",
  "Board Game", "Puzzle Set", "Action Figure", "Building Blocks", "Remote Car",
  "Face Cream", "Shampoo", "Perfume", "Sunscreen", "Hair Dryer",
  "Car Wax", "Dash Cam", "Phone Holder", "Floor Mats", "Tool Kit",
  "Organic Coffee", "Protein Bars", "Energy Drink", "Snack Mix", "Tea Set",
  "Notebook Pack", "Pen Set", "Desk Organizer", "Monitor Arm", "Webcam",
  "Bluetooth Speaker", "Phone Case", "Tablet", "E-Reader", "Gaming Mouse",
  "Backpack", "Sunglasses", "Wallet", "Water Bottle", "Lunch Box",
  "Sofa Cushion", "Throw Blanket", "Wall Clock", "Mirror", "Rug",
  "Resistance Bands", "Jump Rope", "Foam Roller", "Fitness Tracker", "Swim Goggles",
  "Cookware Set", "Blender", "Air Fryer", "Coffee Maker", "Toaster",
  "Bed Sheets", "Pillow Set", "Towel Set", "Curtains", "Candle Set",
  "Skincare Kit", "Makeup Brush Set", "Nail Polish", "Lip Balm", "Face Mask",
  "Car Charger", "Jump Starter", "Tire Pressure Gauge", "Ice Scraper", "Car Cover",
  "Granola", "Honey Jar", "Olive Oil", "Vinegar", "Spice Set",
  "Sticky Notes", "Highlighters", "Stapler", "Scissors", "File Folders",
];

function generateProducts() {
  const products = [];
  for (let i = 0; i < 100; i++) {
    const category = categories[i % categories.length];
    const status = statuses[i % statuses.length];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const baseName = productNames[i % productNames.length];
    const suffix = i >= productNames.length ? ` ${Math.floor(i / productNames.length) + 1}` : "";
    products.push({
      id: i + 1,
      name: baseName + suffix,
      categoryId: category.id,
      categoryName: category.name,
      status,
      colorId: color.id,
      colorName: color.name,
      price: (Math.random() * 200 + 10).toFixed(2),
      stock: Math.floor(Math.random() * 500),
    });
  }
  return products;
}

const products = generateProducts();

const settings = {
  defaultCategoryId: 2, // Clothing
};

module.exports = { categories, colors, products, settings };
