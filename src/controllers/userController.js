const bcrypt = require('bcryptjs');
const { z } = require('zod');
const prisma = require('../db');

const createUserSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
  role: z.enum(['VIEWER', 'ANALYST', 'ADMIN']).optional(),
});

const createUser = async (req, res) => {
  try {
    const validatedData = createUserSchema.parse(req.body);
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(validatedData.password, salt);

    const newUser = await prisma.user.create({
      data: {
        username: validatedData.username,
        passwordHash,
        role: validatedData.role || 'VIEWER',
      },
      select: { id: true, username: true, role: true, isActive: true },
    });

    res.status(201).json(newUser);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'Username already exists.' });
    }
    res.status(500).json({ error: 'Internal server error.' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, username: true, role: true, isActive: true },
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
};

const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (typeof isActive !== 'boolean') {
      return res.status(400).json({ error: 'isActive must be a boolean.' });
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { isActive },
      select: { id: true, username: true, role: true, isActive: true },
    });

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error or user not found.' });
  }
};

const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['VIEWER', 'ANALYST', 'ADMIN'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role.' });
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, username: true, role: true, isActive: true },
    });

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error or user not found.' });
  }
};

module.exports = {
  createUser,
  getAllUsers,
  updateUserStatus,
  updateUserRole,
};
