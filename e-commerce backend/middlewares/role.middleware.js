
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: "Access Denied: You don't have the required permissions" 
            });
        }
        next();
    };
};

module.exports = { authorize };