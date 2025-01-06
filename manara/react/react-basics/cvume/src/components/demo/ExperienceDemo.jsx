export default function ExperienceDemo({
  coName,
  expStartDate,
  expEndDate,
  expLocation,
  jobTitle,
  jobDesc,
}) {
  return (
    <section className="experience-demo">
      <h3>Professional Experience</h3>
      <div className="exp-container">
        <div className="exp-info">
          <div className="date">
            {expStartDate} – {expEndDate}
          </div>
          <div className="location">{expLocation}</div>
        </div>
        <div className="exp-work-info">
          <div className="coName">{coName}</div>
          <div className="job-title">{jobTitle}</div>
          <div className="job-desc">{jobDesc}</div>
        </div>
      </div>
    </section>
  );
}
