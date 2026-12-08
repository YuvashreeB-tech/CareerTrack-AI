
const express = require("express");
const router = express.Router();

const multer = require("multer");
const pdfParse = require("pdf-parse");

const { GoogleGenerativeAI } = require("@google/generative-ai");

// Gemini AI setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// PDF upload configuration
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed."));
    }
  }
});

// ========================================
// 1. PDF Resume Upload API
// ========================================

router.post("/upload-resume", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF resume."
      });
    }

    // Extract text from PDF
    const data = await pdfParse(req.file.buffer);

    if (!data.text.trim()) {
      return res.status(400).json({
        message: "No readable text found in this PDF."
      });
    }

    res.status(200).json({
      success: true,
      resumeText: data.text
    });

  } catch (error) {
    console.error("PDF Error:", error.message);

    res.status(500).json({
      message: error.message || "Failed to extract PDF text."
    });
  }
});

// ========================================
// 2. AI Resume Analyzer API
// ========================================

router.post("/analyze-resume", async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    // Validate input
    if (!resumeText || !jobDescription) {
      return res.status(400).json({
        message: "Resume and job description are required."
      });
    }

    // Check API key
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message: "Gemini API key is missing. Check your backend .env file."
      });
    }

    // Select Gemini model
    const model = genAI.getGenerativeModel({
      model: "gemini-3.5-flash-lite"
    });

    // AI Prompt
    const prompt = `
You are an expert resume analyzer and career advisor.

Analyze the following resume against the job description.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Provide your analysis using these headings:

1. Resume Match Percentage
2. Matching Skills
3. Missing Skills
4. Strengths
5. Weaknesses
6. Improvement Suggestions
7. Final Recommendation

Use simple English and provide practical suggestions.
`;

    // Generate AI response
    const result = await model.generateContent(prompt);

    const response = result.response.text();

    // Send result to frontend
    res.status(200).json({
      success: true,
      analysis: response
    });

  } catch (error) {
    console.error("AI Error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Unknown Gemini API error"
    });
  }
});

module.exports = router;
