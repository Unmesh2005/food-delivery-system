// Initial Data
let restaurants = [
    {
        id: 1,
        name: "Pizza Palace",
        cuisine: "Italian",
        rating: 4.5,
        deliveryTime: "30-40 mins",
        isOpen: true,
        menuItems: [
            { itemId: 101, itemName: "Margherita Pizza", price: 12.99, category: "Main Course" },
            { itemId: 102, itemName: "Garlic Bread", price: 5.99, category: "Appetizer" },
            { itemId: 103, itemName: "Tiramisu", price: 6.99, category: "Dessert" },
            { itemId: 104, itemName: "Pasta Carbonara", price: 14.50, category: "Main Course" }
        ]
    },
    {
        id: 2,
        name: "Burger House",
        cuisine: "American",
        rating: 4.2,
        deliveryTime: "20-30 mins",
        isOpen: true,
        menuItems: [
            { itemId: 201, itemName: "Cheeseburger", price: 10.99, category: "Main Course" },
            { itemId: 202, itemName: "Fries", price: 3.99, category: "Appetizer" },
            { itemId: 203, itemName: "Milkshake", price: 4.99, category: "Dessert" },
            { itemId: 204, itemName: "Chicken Wings", price: 8.99, category: "Appetizer" }
        ]
    },
    {
        id: 3,
        name: "Curry Corner",
        cuisine: "Indian",
        rating: 4.8,
        deliveryTime: "40-50 mins",
        isOpen: true,
        menuItems: [
            { itemId: 301, itemName: "Butter Chicken", price: 15.99, category: "Main Course" },
            { itemId: 302, itemName: "Naan", price: 2.99, category: "Appetizer" },
            { itemId: 303, itemName: "Samosa", price: 4.50, category: "Appetizer" },
            { itemId: 304, itemName: "Gulab Jamun", price: 5.00, category: "Dessert" }
        ]
    }
];

module.exports = { restaurants };
