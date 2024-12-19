export default function EducationDemo({
  uniName,
  eduDegree,
  eduStartDate,
  eduEndDate,
  eduLocation,
}) {
  return (
    <section className="education-section">
      <h3>Education</h3>
      <div className="edu-container">
        <div className="edu-info">
          <div className="date">
            {eduStartDate} – {eduEndDate}
          </div>
          <div className="location">{eduLocation}</div>
        </div>
        <div className="edu-uni-info">
          <div className="uni-name">{uniName}</div>
          <div className="uni-degree">{eduDegree}</div>
        </div>
      </div>
    </section>
  );
}
