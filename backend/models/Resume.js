const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, default: 'Untitled Resume' },
    template: { type: String, enum: ['modern', 'professional', 'creative'], default: 'modern' },

    personalInfo: {
      name: String,
      email: String,
      phone: String,
      address: String,
      linkedin: String,
      github: String,
      summary: String,
    },

    education: [{
      degree: String,
      college: String,
      cgpa: String,
      year: String,
    }],

    skills: {
      technical: [String],
      soft: [String],
    },

    projects: [{
      name: String,
      description: String,
      technologies: String,
      github: String,
    }],

    experience: [{
      company: String,
      role: String,
      duration: String,
      description: String,
    }],

    certifications: [{
      name: String,
      issuer: String,
      date: String,
    }],

    achievements: [String],
    languages: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
