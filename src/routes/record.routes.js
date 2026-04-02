const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');
const recordService = require('../services/record.service');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
  next();
};

router.use(authenticate);

// READ — all roles
router.get('/', requireRole('viewer'), async (req, res) => {
  try {
    res.json(await recordService.getRecords(req.query));
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

router.get('/:id', requireRole('viewer'), async (req, res) => {
  try {
    res.json({ record: await recordService.getRecordById(req.params.id) });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

// WRITE — admin only
router.post('/',
  requireRole('admin'),
  [
    body('amount').isNumeric().withMessage('Amount must be a number'),
    body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense'),
    body('category').trim().notEmpty().withMessage('Category is required'),
    body('date').isISO8601().withMessage('Valid date required'),
  ],
  validate,
  async (req, res) => {
    try {
      const record = await recordService.createRecord(req.body, req.user._id);
      res.status(201).json({ record });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  }
);

router.patch('/:id', requireRole('admin'), async (req, res) => {
  try {
    res.json({ record: await recordService.updateRecord(req.params.id, req.body) });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

router.delete('/:id', requireRole('admin'), async (req, res) => {
  try {
    await recordService.deleteRecord(req.params.id);
    res.json({ message: 'Record soft-deleted successfully' });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

module.exports = router;