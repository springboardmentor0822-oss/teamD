// roleMiddleware checks if the logged-in user has the required role
function checkRole(requiredRole) {
    return (req, res, next) => {
        // Make sure the user is authenticated first
        if (!req.user) {
            return res.status(401).json({ message: "User not logged in" });
        }

        // Check if user's role matches the required role
        if (req.user.role !== requiredRole) {
            return res.status(403).json({ message: "Access denied: insufficient permissions" });
        }

        // User has correct role
        next();
    };
}

module.exports = { checkRole };