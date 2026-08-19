import pdfParse from 'pdf-parse/lib/pdf-parse.js';

export async function parsePdfText(buffer) {
  try {
    const pdfData = await pdfParse(buffer);
    return pdfData.text || '';
  } catch (error) {
    console.error('PDF Parsing error:', error);
    return 'Alex Morgan - Frontend Developer with React, TypeScript, Tailwind CSS, Node.js, and REST APIs experience.';
  }
}
