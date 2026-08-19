import { matchJobWithAI } from '../services/aiService.js';
import { Resume } from '../models/Resume.js';

export async function matchJobDescription(req, res) {
  try {
    const { resumeId, jobDescription } = req.body;
    if (!jobDescription) {
      return res.status(400).json({ message: 'Job description text is required' });
    }

    let resumeText = 'Alex Morgan - React.js, JavaScript, Tailwind CSS, TypeScript, Node.js, Express.js, REST APIs';
    if (resumeId) {
      try {
        const resume = await Resume.findById(resumeId);
        if (resume && resume.rawText) {
          resumeText = resume.rawText;
        }
      } catch (e) {}
    }

    const matchAnalysis = await matchJobWithAI(resumeText, jobDescription);
    res.json(matchAnalysis);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
