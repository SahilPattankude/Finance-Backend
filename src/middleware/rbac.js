const ROLE_LEVELS = { viewer: 1, analyst: 2, admin: 3 };

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthenticated' });

    const userLevel = ROLE_LEVELS[req.user.role] || 0;
    const requiredLevel = Math.min(...roles.map(r => ROLE_LEVELS[r] || 99));

    if (userLevel < requiredLevel) {
      return res.status(403).json({
        error: `Access denied. Requires: [${roles.join(', ')}]. Your role: ${req.user.role}`
      });
    }
    next();
  };
};

module.exports = { requireRole };