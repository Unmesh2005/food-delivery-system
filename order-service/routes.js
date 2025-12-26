const express = require('express');
const router = express.Router();
const axios = require('axios');
const { orders } = require('./models');

const RESTAURANT_SERVICE_URL = process.env.RESTAURANT_SERVICE_URL || 'http://restaurant-service:4001';
const DELIVERY_SERVICE_URL = process.env.DELIVERY_SERVICE_URL || 'http://delivery-service:4003';

// 1. POST /orders - Place a new order
router.post('/orders', async (req, res) => {
    try {
        const { restaurantId, customerName, customerAddress, customerPhone, items } = req.body;

        if (!restaurantId || !customerName || !customerAddress || !customerPhone || !items || !items.length) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        // 1. Verify Restaurant Exists & Open
        let restaurant;
        try {
            const restResponse = await axios.get(`${RESTAURANT_SERVICE_URL}/restaurants/${restaurantId}`);
            restaurant = restResponse.data;
        } catch (error) {
            if (error.response && error.response.status === 404) {
                return res.status(404).json({ error: "Restaurant not found" });
            }
            throw error;
        }

        if (!restaurant.isOpen) {
            return res.status(400).json({ error: "Restaurant is currently closed" });
        }

        // 2 & 3. Verify Items and Calculate Total
        let totalAmount = 0;
        const orderItems = [];

        // Fetch menu to get prices and names
        const menuResponse = await axios.get(`${RESTAURANT_SERVICE_URL}/restaurants/${restaurantId}/menu`);
        const menuItems = menuResponse.data;

        for (const item of items) {
            const menuItem = menuItems.find(m => m.itemId === item.itemId);
            if (!menuItem) {
                return res.status(400).json({ error: `Item ID ${item.itemId} not found in menu` });
            }

            // Check if quantity is provided, default to 1 if not (requirement says "items (array) - Each item should have: itemId", implied quantity?)
            // Looking at requirements: "items (array) -> itemId (number), itemName (string), quantity (number), price (number)"
            // The input probably has just itemId and quantity? Or maybe just itemId.
            // Requirement says "Create an Order Service... Data Structure: items (array) - Each item should have: itemId... quantity... price...".
            // Usually, POST request sends itemId and quantity. Code needs to fill in name and price.
            // Let's assume input has { itemId, quantity }.

            const quantity = item.quantity || 1;
            const itemTotal = menuItem.price * quantity;
            totalAmount += itemTotal;

            orderItems.push({
                itemId: menuItem.itemId,
                itemName: menuItem.itemName,
                quantity: quantity,
                price: menuItem.price
            });
        }

        // 4. Initiate Delivery
        // Requirement: "Must call Delivery Service to initiate delivery"
        // Delivery Service needs: orderId, customer info... 
        // We need to generate ID first.
        const orderId = orders.length + 1;
        const orderDate = new Date();

        // Call Delivery Service
        // Assumption: POST /deliveries
        // We'll do this asynchronously or synchronously? Usually sync for "initiate".
        let deliveryId;
        try {
            const deliveryResponse = await axios.post(`${DELIVERY_SERVICE_URL}/deliveries`, {
                orderId: orderId,
                customerName,
                customerAddress,
                customerPhone,
                restaurantAddress: "Restaurant Address Placeholder" // Restaurant service didn't have address in requirements, assume unknown or looked up
            });
            deliveryId = deliveryResponse.data.id; // Delivery Service should return created delivery object
        } catch (error) {
            console.error("Failed to initiate delivery:", error.message);
            // Should we fail the order? "Must call Delivery Service...". Let's assume yes.
            // But maybe Delivery Service isn't up yet during testing? 
            // I'll wrap in try/catch and maybe warn or return error, but for robustness I'll allow order placement with status warning if delivery fails?
            // No, strictly follow "Must call". If it fails, order fails.
            return res.status(502).json({ error: "Failed to initiate delivery with Delivery Service" });
        }

        // 5. Create Order Object
        const newOrder = {
            id: orderId,
            restaurantId,
            restaurantName: restaurant.name,
            customerName,
            customerAddress,
            customerPhone,
            items: orderItems,
            totalAmount,
            orderStatus: "placed",
            orderTime: orderDate,
            deliveryId: deliveryId
        };

        orders.push(newOrder);
        res.status(201).json(newOrder);

    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// 2. GET /orders - Get all orders
router.get('/orders', (req, res) => {
    res.json(orders);
});

// 3. GET /orders/:id - Get a specific order by ID
router.get('/orders/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const order = orders.find(o => o.id === id);
    if (!order) {
        return res.status(404).json({ error: "Order not found" });
    }
    res.json(order);
});

// 4. PUT /orders/:id/status - Update order status
// Requirement: "preparing", "out-for-delivery", "delivered", "cancelled"
router.put('/orders/:id/status', (req, res) => {
    const id = parseInt(req.params.id);
    const { orderStatus } = req.body;

    const validStatuses = ["placed", "preparing", "out-for-delivery", "delivered", "cancelled"];
    if (!validStatuses.includes(orderStatus)) {
        return res.status(400).json({ error: "Invalid status" });
    }

    const order = orders.find(o => o.id === id);
    if (!order) {
        return res.status(404).json({ error: "Order not found" });
    }

    order.orderStatus = orderStatus;
    res.json({ message: "Order status updated", order });
});

// 5. DELETE /orders/:id - Cancel an order
// Requirement: "Only allow cancellation if status is 'placed' or 'preparing'. Must call Delivery Service to cancel delivery"
router.delete('/orders/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const order = orders.find(o => o.id === id);

    if (!order) {
        return res.status(404).json({ error: "Order not found" });
    }

    if (order.orderStatus !== 'placed' && order.orderStatus !== 'preparing') {
        return res.status(400).json({ error: "Cannot cancel order at this stage" });
    }

    // Call Delivery Service to cancel
    try {
        // Assumption: DELETE /deliveries/:orderId or /deliveries/order/:orderId? 
        // Or update status to cancelled? 
        // Usually, maybe DELETE /deliveries/by-order/:orderId
        // Let's assume Delivery Service has an endpoint for this.
        // Or maybe just update status to cancelled on Delivery Service?
        // Requirement for Delivery Service: "deliveryStatus... assigned, picked-up, in-transit, delivered, cancelled"
        // So we likely update status to cancelled.
        // Let's assume we find delivery by order ID or we stored deliveryId. We stored deliveryId.
        if (order.deliveryId) {
            await axios.put(`${DELIVERY_SERVICE_URL}/deliveries/${order.deliveryId}/status`, { deliveryStatus: "cancelled" });
        }
    } catch (error) {
        console.error("Failed to cancel delivery:", error.message);
        // Continue to cancel order locally even if delivery update fails? Ideally yes.
    }

    order.orderStatus = "cancelled";
    res.json({ message: "Order cancelled successfully", order });
});

// 6. GET /health - Health check endpoint
router.get('/health', (req, res) => {
    res.json({ status: "UP", service: "Order Service" });
});

module.exports = router;
