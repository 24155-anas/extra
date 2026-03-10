/**
 * Role-Based Access Control middleware.
 * Usage:  router.get('/admin-only', authenticate, authorize('admin'), handler)
 *
 * @param  {...string} allowedRoles  One or more role names (customer, driver, admin)
 * @returns Express middleware
 */
const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.roles) {
            return res.status(401).json({ error: 'Authentication required.' });
        }

        const hasRole = req.user.roles.some((role) => allowedRoles.includes(role));
        if (!hasRole) {
            return res.status(403).json({
                error: `Access denied. Required role(s): ${allowedRoles.join(', ')}`,
            });
        }

        next();
    };
};

module.exports = { authorize };
