const router = require('express').Router();
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');
const dashboardService = require('../services/dashboard.service');

// Analyst and above can access dashboard
router.use(authenticate, requireRole('analyst'));

router.get('/summary', async (req, res) => {
  try {
    res.json({ summary: await dashboardService.getSummary() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/categories', async (req, res) => {
  try {
    res.json({ categories: await dashboardService.getCategoryTotals() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/trends', async (req, res) => {
  try {
    res.json({ trends: await dashboardService.getMonthlyTrends() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/recent', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    res.json({ activity: await dashboardService.getRecentActivity(limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;