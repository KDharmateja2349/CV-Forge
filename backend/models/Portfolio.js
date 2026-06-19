const mongoose = require('mongoose');
const crypto = require('crypto');

const portfolioSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, default: 'My Portfolio' },
    slug: { type: String, unique: true, index: true },
    template: { type: String, enum: ['modern', 'professional', 'creative'], default: 'modern' },
    theme: {
      primary: { type: String, default: '#3b82f6' },
      background: { type: String, default: '#ffffff' },
      text: { type: String, default: '#0f172a' },
    },
    profilePhoto: { type: String, default: '' },
    about: {
      name: String,
      role: String,
      bio: String,
      email: String,
      phone: String,
      location: String,
    },
    skills: [String],
    education: [{ degree: String, college: String, year: String }],
    projects: [{ name: String, description: String, link: String, tech: String }],
    certifications: [{ name: String, issuer: String, date: String }],
    experience: [{ company: String, role: String, duration: String, description: String }],
    socialLinks: {
      linkedin: String,
      github: String,
      twitter: String,
      website: String,
    },
  },
  { timestamps: true }
);

// Auto-generate a URL-safe slug
portfolioSchema.pre('validate', function (next) {
  if (!this.slug) {
    this.slug = crypto.randomBytes(6).toString('hex');
  }
  next();
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
