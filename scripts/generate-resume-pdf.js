const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const inputPath = path.join(__dirname, '../public/resume/Kashvini-S-Resume.txt');
const outputPath = path.join(__dirname, '../public/resume/Kashvini-S-Resume.pdf');

const text = fs.readFileSync(inputPath, 'utf8');
const doc = new PDFDocument({ size: 'A4', margins: { top: 50, bottom: 50, left: 60, right: 60 } });
const writeStream = fs.createWriteStream(outputPath);
doc.pipe(writeStream);

doc.font('Times-Roman').fontSize(12).lineGap(6);

doc.text(text, { align: 'left' });

doc.end();

writeStream.on('finish', () => {
  console.log('PDF generated at:', outputPath);
});
writeStream.on('error', (err) => {
  console.error('Error generating PDF:', err);
});
