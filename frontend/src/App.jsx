
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import axios from "axios";

import "./App.css";

import JobForm from "./components/JobForm";
import JobList from "./components/JobList";

const API_URL = "https://careertrack-ai-gg7o.onrender.com/api/jobs";
const AI_URL = "https://careertrack-ai-gg7o.onrender.com/api/ai/analyze-resume";
const PDF_URL = "https://careertrack-ai-gg7o.onrender.com/api/ai/upload-resume";

function App() {
  const [page, setPage] = useState("dashboard");
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  // AI Analyzer states
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [matchScore, setMatchScore] = useState(null);
  const [loading, setLoading] = useState(false);

  // PDF Upload states
  const [pdfFile, setPdfFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Fetch jobs from MongoDB
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get(API_URL);
        setJobs(response.data);
      } catch (error) {
        setError("Unable to load applications. Check your backend.");
      }
    };

    fetchJobs();
  }, []);

  // Add new job
  const addJob = async (job) => {
    try {
      const response = await axios.post(API_URL, job);
      setJobs((prevJobs) => [...prevJobs, response.data]);
      setError("");
      return response.data;
    } catch (error) {
      setError("Unable to add job application.");
      return null;
    }
  };

  // Delete job
  const deleteJob = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setJobs((prevJobs) =>
        prevJobs.filter((job) => job._id !== id)
      );
      setError("");
    } catch (error) {
      setError("Unable to delete application.");
    }
  };

  // Update job status
  const updateStatus = async (id, status) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        status
      });

      setJobs((prevJobs) =>
        prevJobs.map((job) =>
          job._id === id ? response.data : job
        )
      );

      setError("");
    } catch (error) {
      setError("Unable to update application status.");
    }
  };

  // Count applications
  const count = (status) => {
    return jobs.filter((job) => job.status === status).length;
  };

  // Upload PDF Resume
  const uploadResume = async () => {
    if (!pdfFile) {
      setError("Please select a PDF resume first.");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setAnalysis("");
      setMatchScore(null);

      const formData = new FormData();
      formData.append("resume", pdfFile);

      const response = await axios.post(PDF_URL, formData);

      setResumeText(response.data.resumeText);
      setError("");

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "PDF upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  // AI Resume Analysis
  const analyzeResume = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError("Please provide both resume and job description.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnalysis("");
      setMatchScore(null);

      const response = await axios.post(AI_URL, {
        resumeText,
        jobDescription
      });

      const aiResult = response.data.analysis;

      setAnalysis(aiResult);

      // Extract match percentage
      const score = aiResult.match(/(\d{1,3})%/);

      if (score) {
        setMatchScore(Math.min(Number(score[1]), 100));
      } else {
        setMatchScore(null);
      }

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "AI analysis failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>CareerTrack AI</h2>

        <button onClick={() => setPage("dashboard")}>
          Dashboard
        </button>

        <button onClick={() => setPage("applications")}>
          My Applications
        </button>

        <button onClick={() => setPage("ai")}>
          AI Resume Analyzer
        </button>
      </aside>

      {/* Main Content */}
      <main className="main">

        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Dashboard */}
        {page === "dashboard" && (
          <>
            <h1>Dashboard</h1>
            <p>Welcome back! Track your career journey.</p>

            <div className="stats">

              <div className="card">
                <h3>Total Applications</h3>
                <h2>{jobs.length}</h2>
              </div>

              <div className="card">
                <h3>Interviews</h3>
                <h2>{count("Interview")}</h2>
              </div>

              <div className="card">
                <h3>Selected</h3>
                <h2>{count("Selected")}</h2>
              </div>

              <div className="card">
                <h3>Rejected</h3>
                <h2>{count("Rejected")}</h2>
              </div>

            </div>

            <h2>Start your career journey!</h2>
            <p>You have {jobs.length} job applications.</p>
          </>
        )}

        {/* Applications Page */}
        {page === "applications" && (
          <>
            <h1>My Applications</h1>

            <JobForm onAdd={addJob} />

            <JobList
              jobs={jobs}
              onDelete={deleteJob}
              onStatusChange={updateStatus}
            />
          </>
        )}

        {/* AI Resume Analyzer */}
        {page === "ai" && (
          <>
            <h1>AI Resume Analyzer</h1>

            <p>
              Analyze your resume against a job description using Gemini AI.
            </p>

            <div className="card">

              {/* PDF Upload */}
              <h3>Upload Your Resume (PDF)</h3>

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) => {
                  setPdfFile(e.target.files[0] || null);
                  setError("");
                }}
              />

              <br /><br />

              <button
                onClick={uploadResume}
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Upload PDF"}
              </button>

              <p>
                Maximum file size: 5 MB
              </p>

              <hr />

              {/* Resume Text */}
              <h3>Extracted / Paste Resume Text</h3>

              <textarea
                placeholder="Upload a PDF or paste your resume text here..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                rows="10"
                style={{ width: "100%", padding: "12px" }}
              />

              <h3>Paste Job Description</h3>

              <textarea
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows="8"
                style={{ width: "100%", padding: "12px" }}
              />

              <button
                onClick={analyzeResume}
                disabled={loading || uploading}
              >
                {loading ? "Analyzing..." : "Analyze My Resume"}
              </button>

            </div>

            {/* AI Results */}
            {analysis && (
              <div className="card ai-results">
                <h2>AI Analysis Results</h2>

                {/* Resume Match Score */}
                {matchScore !== null && (
                  <div className="match-score">
                    <h3>Resume Match Score</h3>

                    <h1>{matchScore}%</h1>

                    <div className="score-bar">
                      <div
                        className="score-progress"
                        style={{ width: `${matchScore}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="ai-analysis">
                  <ReactMarkdown>
                    {analysis}
                  </ReactMarkdown>
                </div>
              </div>
            )}

          </>
        )}

      </main>
    </div>
  );
}

export default App;
