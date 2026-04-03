const prisma = require('../db');

const getSummary = async (req, res) => {
  try {
    const incomeAgg = await prisma.financialRecord.aggregate({
      _sum: { amount: true },
      where: { type: 'INCOME' }
    });
    
    const expenseAgg = await prisma.financialRecord.aggregate({
      _sum: { amount: true },
      where: { type: 'EXPENSE' }
    });

    const totalIncome = incomeAgg._sum.amount || 0;
    const totalExpenses = expenseAgg._sum.amount || 0;
    const netBalance = totalIncome - totalExpenses;

    res.json({ totalIncome, totalExpenses, netBalance });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
};

const getCategories = async (req, res) => {
  try {
    const group = await prisma.financialRecord.groupBy({
      by: ['category'],
      _sum: { amount: true },
    });

    const result = group.map((item) => ({
      category: item.category,
      totalAmount: item._sum.amount || 0,
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
};

const getRecent = async (req, res) => {
  try {
    const records = await prisma.financialRecord.findMany({
      orderBy: { date: 'desc' },
      take: 5
    });
    
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
};

module.exports = {
  getSummary,
  getCategories,
  getRecent
};
