const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const Response = require('../models/Response');

router.post('/submit', authMiddleware, async (req, res) => {
    const { answers } = req.body;

    try {
        const response = await Response.findOneAndUpdate(
            { user: req.user.id },
            { $set: { answers, submittedAt: Date.now() } },
            { new: true, upsert: true }
        );

        res.json(response);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

router.get('/me', authMiddleware, async (req, res) => {
    try {
        const response = await Response.findOne({ user: req.user.id });

        if (!response) {
            return res.status(404).json({ message: 'No survey response found for this user.' });
        }

        res.json(response);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
