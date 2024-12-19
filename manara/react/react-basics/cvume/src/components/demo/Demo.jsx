import "../../styles/Demo.css";

function PersonalnfoSection() {
  return (
    <section className="personal-info-section">
      <h1>Josephine Meyers</h1>
      <div className="personal-contact">
        <span className="email">josephine.meyers@mail.co.uk</span>
        <span className="phone">+44 3245 5521 5521</span>
        <span className="address">London, UK</span>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="education-section">
      <h3>Education</h3>
      <div className="edu-container">
        <div className="edu-info">
          <div className="date">08/2020 – present</div>
          <div className="location">New York City, US</div>
        </div>
        <div className="edu-uni-info">
          <div className="uni-name">London City University</div>
          <div className="uni-degree">Bachelors in Economics</div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="experience-section">
      <h3>Professional Experience</h3>
      <div className="exp-container">
        <div className="exp-info">
          <div className="date">08/2020 – present</div>
          <div className="location">New York City, US</div>
        </div>
        <div className="exp-work-info">
          <div className="coname">Umbrella Inc.</div>
          <div className="job-title">UX & UI Designer</div>
          <div className="job-desc">
            Designed and prototyped user interface patterns for various clients
            in various industries, ranging from self-service apps within the
            telecommunications-sector to mobile games for IOS and Android
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Demo() {
  return (
    <>
      <PersonalnfoSection />
      <EducationSection />
      <ExperienceSection />
    </>
  );
}
