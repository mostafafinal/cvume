import "../../styles/Demo.css";

function PersonalnfoSection({ name, email, phone, address }) {
  return (
    <section className="personal-info-section">
      <h1>{name}</h1>
      <div className="personal-contact">
        <span className="email">{email}</span>
        <span className="phone">{phone}</span>
        <span className="address">{address}</span>
      </div>
    </section>
  );
}

function EducationSection({ uniName, degree, startDate, endDate, location }) {
  return (
    <section className="education-section">
      <h3>Education</h3>
      <div className="edu-container">
        <div className="edu-info">
          <div className="date">
            {startDate} – {endDate}
          </div>
          <div className="location">{location}</div>
        </div>
        <div className="edu-uni-info">
          <div className="uni-name">{uniName}</div>
          <div className="uni-degree">{degree}</div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection({
  coName,
  startDate,
  endDate,
  location,
  jobTitle,
  jobDesc,
}) {
  return (
    <section className="experience-section">
      <h3>Professional Experience</h3>
      <div className="exp-container">
        <div className="exp-info">
          <div className="date">
            {startDate} – {endDate}
          </div>
          <div className="location">{location}</div>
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

export default function Demo({ personal, education, experience }) {
  return (
    <>
      <PersonalnfoSection {...personal} />
      <EducationSection {...education} />
      <ExperienceSection {...experience} />
    </>
  );
}
