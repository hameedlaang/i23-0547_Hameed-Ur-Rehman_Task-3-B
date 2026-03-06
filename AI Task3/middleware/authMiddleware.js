function isAuthenticated(req, res, next) {
    if (req.session.user) {
        next();
    } else {
        res.status(401).send("Please login first");
    }
}
// Auth Middleware
module.exports = isAuthenticated;