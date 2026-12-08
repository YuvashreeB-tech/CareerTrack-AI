
import { useState } from "react";

function JobForm({ onAdd }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jobLink, setJobLink] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newJob = {
      company,
      role,
      jobLink,
      status: "Applied"
    };

    setLoading(true);

    const savedJob = await onAdd(newJob);

    if (savedJob) {
      setCompany("");
      setRole("");
      setJobLink("");
    }

    setLoading(false);
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <h2>Add New Application</h2>

      <input
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        required
      />

      <input
        placeholder="Job Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        required
      />

      <input
        placeholder="Job Link (optional)"
        value={jobLink}
        onChange={(e) => setJobLink(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : "+ Add Application"}
      </button>
    </form>
  );
}

export default JobForm;
