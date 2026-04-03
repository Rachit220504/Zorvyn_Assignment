const { z } = require('zod');
const prisma = require('../db');

const recordSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(['INCOME', 'EXPENSE']),
  category: z.string().min(1),
  date: z.string().datetime().optional(),
  notes: z.string().optional(),
});

const createRecord = async (req, res) => {
  try {
    const data = recordSchema.parse(req.body);
    const record = await prisma.financialRecord.create({
      data: {
        ...data,
        userId: req.user.id,
      },
    });
    res.status(201).json(record);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: 'Internal server error.' });
  }
};

const getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate, page = 1, limit = 10 } = req.query;
    
    const where = {};
    if (type) where.type = type;
    if (category) where.category = category;
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const records = await prisma.financialRecord.findMany({
      where,
      skip,
      take,
      orderBy: { date: 'desc' }
    });

    res.json(records);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
};

const updateRecord = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Partially update fields without full validation for simplicity, or re-use partial Zod schema.
    const record = await prisma.financialRecord.update({
      where: { id },
      data: req.body,
    });
    res.json(record);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Record not found.' });
    }
    res.status(500).json({ error: 'Internal server error.' });
  }
};

const deleteRecord = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.financialRecord.delete({
      where: { id },
    });
    res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Record not found.' });
    }
    res.status(500).json({ error: 'Internal server error.' });
  }
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};
