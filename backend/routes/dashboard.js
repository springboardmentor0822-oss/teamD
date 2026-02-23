const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');

router.get('/', auth, (req, res) => {

    if (req.user.role === "citizen") {
        return res.json({
            message: "Citizen Dashboard",
            role: "citizen"
        });
    }

    if (req.user.role === "public_official") {
        return res.json({
            message: "Official Dashboard",
            role: "public_official"
        });
    }

});

module.exports = router;
