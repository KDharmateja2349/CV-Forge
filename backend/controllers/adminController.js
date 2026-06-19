const User = require('../models/User');
const Resume = require('../models/Resume');
const Portfolio = require('../models/Portfolio');

exports.listUsers = async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users);
};

exports.deleteUser = async (req, res) => {
  if (req.params.id === String(req.user._id)) {
    return res.status(400).json({ message: 'You cannot delete yourself' });
  }
  await User.findByIdAndDelete(req.params.id);
  await Resume.deleteMany({ user: req.params.id });
  await Portfolio.deleteMany({ user: req.params.id });
  res.json({ message: 'User and related data deleted' });
};

exports.listResumes = async (_req, res) => {
  const items = await Resume.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(items);
};

exports.listPortfolios = async (_req, res) => {
  const items = await Portfolio.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(items);
};
