import PersonalInfo from "./personal-info/PresonalInfo";
import Education from "./education/Education";
import Experience from "./experience/Experience";
import Demo from "./demo/Demo";
import data from "./data";
import { useState } from "react";
import "./../styles/App.css";

function App() {
  const [personal, setPersonal] = useState(data.personal);
  const [education, setEducation] = useState(data.education);
  const [experience, setExperience] = useState(data.experience);

  return (
    <div className="main-container">
      <nav>
        <PersonalInfo data={personal} onChange={setPersonal} />
        <Education data={education} onChange={setEducation} />
        <Experience data={experience} onChange={setExperience} />
      </nav>
      <main>
        <Demo
          personal={personal}
          education={education}
          experience={experience}
        />
      </main>
    </div>
  );
}

export default App;
