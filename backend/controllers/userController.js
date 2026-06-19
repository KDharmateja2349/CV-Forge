const User = require('../models/User');

exports.getMe = async (req, res) => {
  res.json(req.user);
};

exports.updateMe = async (req, res) => {
  const { name, email } = req.body;
  if (name) req.user.name = name;
  if (email) req.user.email = email.toLowerCase();
  await req.user.save();
  res.json(req.user);
};

exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) return res.status(400).json({ message: 'Missing fields' });
  if (newPassword.length < 6) return res.status(400).json({ message: 'Password too short' });

  const ok = await req.user.comparePassword(currentPassword);
  if (!ok) return res.status(401).json({ message: 'Current password is wrong' });

  req.user.password = newPassword;
  await req.user.save();
  res.json({ message: 'Password updated' });
};

exports.uploadPhoto = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  req.user.profileImage = `/uploads/${req.file.filename}`;
  await req.user.save();
  res.json({ profileImage: req.user.profileImage });
};
