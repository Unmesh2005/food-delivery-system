const express = require('express');
const router = express.Router();
const { deliveries } = require('./models');

const DRIVERS = ["Driver-01", "Driver-02", "Driver-03", "Driver-04"];

// 1. POST /deliveries - Create a new delivery (Called by Order Service)
router.post('/deliveries', (req, res) => {
    const { orderId, customerName, customerAddress, customerPhone, restaurantAddress } = req.body;

    if (!orderId || !customerName || !customerAddress || !customerPhone) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    // Randomly assign driver
    const randomDriver = DRIVERS[Math.floor(Math.random() * DRIVERS.length)];

    const newDelivery = {
        id: deliveries.length + 1,
        orderId,
        customerName,
        customerAddress,
        customerPhone,
        restaurantAddress, // Optional
        deliveryStatus: "assigned",
        driverName: randomDriver,
        estimatedTime: "30 mins",
        assignedAt: new Date()
    };

    deliveries.push(newDelivery);
    res.status(201).json(newDelivery);
});

// 1.1 GET /deliveries - Get all deliveries
router.get('/deliveries', (req, res) => {
    res.json(deliveries);
});

// 2. PUT /deliveries/:id/status - Update delivery status
router.put('/deliveries/:id/status', (req, res) => {
    const id = parseInt(req.params.id);
    const { deliveryStatus } = req.body;

    // Statuses: "assigned", "picked-up", "in-transit", "delivered", "cancelled"
    const validStatuses = ["assigned", "picked-up", "in-transit", "delivered", "cancelled"];
    if (!validStatuses.includes(deliveryStatus)) {
        return res.status(400).json({ error: "Invalid status" });
    }

    const delivery = deliveries.find(d => d.id === id);
    if (!delivery) {
        return res.status(404).json({ error: "Delivery not found" });
    }

    delivery.deliveryStatus = deliveryStatus;
    res.json({ message: "Delivery status updated", delivery });
});

// 3. GET /deliveries/:id - Get delivery details (to track status)
router.get('/deliveries/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const delivery = deliveries.find(d => d.id === id);
    if (!delivery) {
        return res.status(404).json({ error: "Delivery not found" });
    }
    res.json(delivery);
});

// 4. GET /health - Health check endpoint
router.get('/health', (req, res) => {
    res.json({ status: "UP", service: "Delivery Service" });
});

module.exports = router;
