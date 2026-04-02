const FinancialRecord = require('../models/record.model');

const createRecord = async (data, userId) => {
  return FinancialRecord.create({ ...data, createdBy: userId });
};

const getRecords = async ({ type, category, startDate, endDate, page = 1, limit = 20 }) => {
  const filter = {};
  if (type) filter.type = type;
  if (category) filter.category = { $regex: category, $options: 'i' };
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;
  const [records, total] = await Promise.all([
    FinancialRecord.find(filter)
      .populate('createdBy', 'name email')
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit)),
    FinancialRecord.countDocuments(filter),
  ]);

  return {
    records,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit),
    },
  };
};

const getRecordById = async (id) => {
  const record = await FinancialRecord.findById(id).populate('createdBy', 'name email');
  if (!record) throw { status: 404, message: 'Record not found' };
  return record;
};

const updateRecord = async (id, data) => {
  const record = await FinancialRecord.findByIdAndUpdate(
    id,
    { ...data },
    { new: true, runValidators: true }
  );
  if (!record) throw { status: 404, message: 'Record not found' };
  return record;
};

// Soft delete — just sets deletedAt, does not remove from DB
const deleteRecord = async (id) => {
  const record = await FinancialRecord.findByIdAndUpdate(
    id,
    { deletedAt: new Date() },
    { new: true }
  );
  if (!record) throw { status: 404, message: 'Record not found' };
};

module.exports = { createRecord, getRecords, getRecordById, updateRecord, deleteRecord };