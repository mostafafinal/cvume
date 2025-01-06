import Data from "../data";

function EduContainer({
  uniName,
  eduDegree,
  eduStartDate,
  eduEndDate,
  eduLocation,
}) {
  return (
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
  );
}

export default function EducationDemo({
  uniName,
  eduDegree,
  eduStartDate,
  eduEndDate,
  eduLocation,
}) {
  return (
    <section className="education-demo">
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
      {Data.savedEduData.length > 0 &&
        Data.savedEduData.map((edu) => (
          <EduContainer {...edu} key={edu.uniName} />
        ))}
    </section>
  );
}
