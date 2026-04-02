const FinancialRecord = require('../models/record.model');

const getSummary = async () => {
  const result = await FinancialRecord.aggregate([
    { $match: { deletedAt: null } },
    {
      $group: {
        _id: null,
        totalIncome:   { $sum: { $cond: [{ $eq: ['$type', 'income'] },  '$amount', 0] } },
        totalExpenses: { $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] } },
        totalRecords:  { $sum: 1 },
      },
    },
    {
      $addFields: {
        netBalance: { $subtract: ['$totalIncome', '$totalExpenses'] },
      },
    },
    { $project: { _id: 0 } },
  ]);

  return result[0] || { totalIncome: 0, totalExpenses: 0, netBalance: 0, totalRecords: 0 };
};

const getCategoryTotals = async () => {
  return FinancialRecord.aggregate([
    { $match: { deletedAt: null } },
    {
      $group: {
        _id: { category: '$category', type: '$type' },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        category: '$_id.category',
        type: '$_id.type',
        total: 1,
        count: 1,
      },
    },
    { $sort: { total: -1 } },
  ]);
};

const getMonthlyTrends = async () => {
  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

  return FinancialRecord.aggregate([
    { $match: { deletedAt: null, date: { $gte: twelveMonthsAgo } } },
    {
      $group: {
        _id: {
          month: { $dateToString: { format: '%Y-%m', date: '$date' } },
          type: '$type',
        },
        total: { $sum: '$amount' },
      },
    },
    {
      $project: {
        _id: 0,
        month: '$_id.month',
        type: '$_id.type',
        total: 1,
      },
    },
    { $sort: { month: -1 } },
  ]);
};

const getRecentActivity = async (limit = 10) => {
  return FinancialRecord.find()
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 })
    .limit(limit);
};

module.exports = { getSummary, getCategoryTotals, getMonthlyTrends, getRecentActivity };