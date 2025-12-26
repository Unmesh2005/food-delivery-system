const express = require('express');
const router = express.Router();
const { restaurants } = require('./models');

// 1. GET /restaurants - Get all restaurants
router.get('/restaurants', (req, res) => {
    res.json(restaurants);
});

// 2. GET /restaurants/:id - Get a specific restaurant by ID
router.get('/restaurants/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const restaurant = restaurants.find(r => r.id === id);
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }
    res.json(restaurant);
});

// 3. GET /restaurants/:id/menu - Get menu items for a specific restaurant
router.get('/restaurants/:id/menu', (req, res) => {
    const id = parseInt(req.params.id);
    const restaurant = restaurants.find(r => r.id === id);
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }
    res.json(restaurant.menuItems);
});

// 4. POST /restaurants - Add a new restaurant
router.post('/restaurants', (req, res) => {
    const newRestaurant = req.body;

    // Basic validation
    if (!newRestaurant.name || !newRestaurant.cuisine || !newRestaurant.rating || !newRestaurant.deliveryTime || newRestaurant.isOpen === undefined) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    newRestaurant.id = restaurants.length + 1; // Simple ID generation
    if (!newRestaurant.menuItems) {
        newRestaurant.menuItems = [];
    }

    restaurants.push(newRestaurant);
    res.status(201).json(newRestaurant);
});

// 5. PUT /restaurants/:id/status - Update restaurant open/closed status
router.put('/restaurants/:id/status', (req, res) => {
    const id = parseInt(req.params.id);
    const { isOpen } = req.body;

    if (isOpen === undefined) {
        return res.status(400).json({ error: "Missing 'isOpen' field" });
    }

    const restaurant = restaurants.find(r => r.id === id);
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    restaurant.isOpen = isOpen;
    res.json({ message: "Restaurant status updated", restaurant });
});

// 6. GET /health - Health check endpoint
router.get('/health', (req, res) => {
    res.json({ status: "UP", service: "Restaurant Service" });
});

module.exports = router;
