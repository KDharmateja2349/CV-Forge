// Generates a resume PDF using PDFKit and streams it to the response.
const PDFDocument = require('pdfkit');

function h(doc, text) {
  doc.moveDown(0.6);
  doc.fontSize(13).fillColor('#3b82f6').text(text.toUpperCase(), { underline: false });
  doc.moveTo(doc.x, doc.y + 2).lineTo(550, doc.y + 2).strokeColor('#3b82f6').stroke();
  doc.moveDown(0.4);
  doc.fillColor('#0f172a').fontSize(10);
}

function line(doc, text) {
  if (!text) return;
  doc.fontSize(10).fillColor('#0f172a').text(text);
}

function generateResumePDF(resume, stream) {
  const doc = new PDFDocument({ size: 'A4', margin: 48 });
  doc.pipe(stream);

  const p = resume.personalInfo || {};
  // Header
  doc.fontSize(22).fillColor('#0f172a').text(p.name || resume.title || 'Resume', { align: 'left' });
  const contactBits = [p.email, p.phone, p.address, p.linkedin, p.github].filter(Boolean).join('  ·  ');
  if (contactBits) doc.moveDown(0.2).fontSize(9).fillColor('#475569').text(contactBits);

  if (p.summary) {
    h(doc, 'Summary');
    line(doc, p.summary);
  }

  if (resume.education?.length) {
    h(doc, 'Education');
    resume.education.forEach((e) => {
      doc.fontSize(10).fillColor('#0f172a').text(`${e.degree || ''} — ${e.college || ''}`, { continued: false });
      doc.fillColor('#475569').text(`${e.year || ''}${e.cgpa ? '  ·  CGPA: ' + e.cgpa : ''}`);
      doc.moveDown(0.2);
    });
  }

  const tech = resume.skills?.technical || [];
  const soft = resume.skills?.soft || [];
  if (tech.length || soft.length) {
    h(doc, 'Skills');
    if (tech.length) line(doc, `Technical: ${tech.join(', ')}`);
    if (soft.length) line(doc, `Soft: ${soft.join(', ')}`);
  }

  if (resume.projects?.length) {
    h(doc, 'Projects');
    resume.projects.forEach((pr) => {
      doc.fontSize(10).fillColor('#0f172a').text(pr.name || '', { continued: false });
      if (pr.technologies) doc.fillColor('#475569').text(`Tech: ${pr.technologies}`);
      if (pr.description) doc.fillColor('#0f172a').text(pr.description);
      if (pr.github) doc.fillColor('#3b82f6').text(pr.github, { link: pr.github, underline: true });
      doc.moveDown(0.2);
    });
  }

  if (resume.experience?.length) {
    h(doc, 'Experience');
    resume.experience.forEach((x) => {
      doc.fontSize(10).fillColor('#0f172a').text(`${x.role || ''} — ${x.company || ''}`);
      doc.fillColor('#475569').text(x.duration || '');
      if (x.description) doc.fillColor('#0f172a').text(x.description);
      doc.moveDown(0.2);
    });
  }

  if (resume.certifications?.length) {
    h(doc, 'Certifications');
    resume.certifications.forEach((c) => {
      line(doc, `${c.name || ''} — ${c.issuer || ''} (${c.date || ''})`);
    });
  }

  if (resume.achievements?.length) {
    h(doc, 'Achievements');
    resume.achievements.forEach((a) => line(doc, `• ${a}`));
  }

  if (resume.languages?.length) {
    h(doc, 'Languages');
    line(doc, resume.languages.join(', '));
  }

  doc.end();
}

module.exports = { generateResumePDF };
