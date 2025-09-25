// Sample products array
const products = [
    { name: "Team Jersey", category: "apparel", price: 50 },
    { name: "Energy Drink", category: "snacks", price: 12 },
    { name: "Arena Day Pass", category: "gear", price: 15 },
    { name: "Switchable Keycaps", category: "access", price: 20 }
];

// Function to get discount based on category
function getCategoryDiscount(category) {
    switch (category) {
        case "gear":
            return 0.10;   // 10%
        case "apparel":
            return 0.15;   // 15%
        case "snacks":
            return 0.08;   // 8%
        case "access":
            return 0.05;   // 5%
        default:
            return 0;
    }
}

// Function to calculate price after discount
function priceAfterCategoryDiscount(product) {
    let rate = getCategoryDiscount(product.category);
    return product.price * (1 - rate);
}

// Example: calculate and print all
for (let p of products) {
    console.log(`${p.name} original: $${p.price}, after discount: $${priceAfterCategoryDiscount(p).toFixed(2)}`);
}
// Task 3
function findProductById(id) {
    for (let p of products) {
        if (p.id === id) {
            return p;
        }
    }
    return null;
}
