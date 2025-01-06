import PresonalInfoForm from "./personal-info/PresonalInfoForm";
import ExperienceForm from "./experience/ExperienceForm";
import Demo from "./demo/Demo";
import data from "./data";
import { useState } from "react";
import "./../styles/App.css";
import Eduction from "./education/Education";

function App() {
  const [allData, setAllData] = useState(data);

  return (
    <div className="main-container">
      <nav>
        <PresonalInfoForm
          allData={allData}
          personalData={allData.personal}
          onChange={setAllData}
        />
        <Eduction
          allData={allData}
          eduData={allData.education}
          onChange={setAllData}
        />
        <ExperienceForm
          allData={allData}
          expData={allData.experience}
          onChange={setAllData}
        />
      </nav>
      <main>
        <Demo
          personal={allData.personal}
          education={allData.education}
          experience={allData.experience}
        />
      </main>
    </div>
  );
}

export default App;
