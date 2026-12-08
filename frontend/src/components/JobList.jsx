
function JobList({ jobs, onDelete, onStatusChange }) {
  return (
    <div>
      <h2>My Applications</h2>

      {jobs.length === 0 && <p>No applications added yet.</p>}

      {jobs.map((job) => (
        <div className="job-card" key={job._id}>
          <div>
            <h3>{job.company}</h3>
            <p>{job.role}</p>

            {job.jobLink && (
              <a href={job.jobLink} target="_blank" rel="noreferrer">
                View Job
              </a>
            )}
          </div>

          <select
            value={job.status}
            onChange={(e) =>
              onStatusChange(job._id, e.target.value)
            }
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>

          <button onClick={() => onDelete(job._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default JobList;
