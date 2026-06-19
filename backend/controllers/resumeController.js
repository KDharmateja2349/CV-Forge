const Resume = require('../models/Resume');
const { generateResumePDF } = require('../utils/pdf');

exports.list = async (req, res) => {
  const q = (req.query.q || '').trim();
  const filter = { user: req.user._id };
  if (q) filter.title = { $regex: q, $options: 'i' };
  const resumes = await Resume.find(filter).sort({ updatedAt: -1 });
  res.json(resumes);
};

exports.create = async (req, res) => {
  const resume = await Resume.create({ ...req.body, user: req.user._id });
  res.status(201).json(resume);
};

exports.get = async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ message: 'Not found' });
  res.json(resume);
};

exports.update = async (req, res) => {
  const resume = await Resume.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  if (!resume) return res.status(404).json({ message: 'Not found' });
  res.json(resume);
};

exports.remove = async (req, res) => {
  const r = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!r) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};

exports.downloadPdf = async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ message: 'Not found' });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${(resume.title || 'resume').replace(/[^\w-]+/g, '_')}.pdf"`);
  generateResumePDF(resume, res);
};
