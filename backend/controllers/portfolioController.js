const Portfolio = require('../models/Portfolio');

exports.list = async (req, res) => {
  const items = await Portfolio.find({ user: req.user._id }).sort({ updatedAt: -1 });
  res.json(items);
};

exports.create = async (req, res) => {
  const p = await Portfolio.create({ ...req.body, user: req.user._id });
  res.status(201).json(p);
};

exports.get = async (req, res) => {
  const p = await Portfolio.findOne({ _id: req.params.id, user: req.user._id });
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
};

exports.update = async (req, res) => {
  const p = await Portfolio.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
};

exports.remove = async (req, res) => {
  const p = await Portfolio.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};

// Public — no auth — for the shareable portfolio link
exports.getPublic = async (req, res) => {
  const p = await Portfolio.findOne({ slug: req.params.slug });
  if (!p) return res.status(404).json({ message: 'Portfolio not found' });
  res.json(p);
};
