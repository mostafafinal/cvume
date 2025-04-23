import { data, demo } from "./data";
import Demo from "./demo/Demo";
import PresonalInfoForm from "./main/personal-info/PresonalInfoForm";
import Education from "./main/education/Education";
import Experience from "./main/Experience";
import { useState } from "react";
import "./../styles/App.css";

function App() {
  const [currData, setCurrData] = useState(demo);

  return (
    <div className="main-container">
      <nav>
        <PresonalInfoForm data={currData} onChange={setCurrData} />
        <Education data={currData} onChange={setCurrData} />
        <Experience data={currData} onChange={setCurrData} />
      </nav>
      <main>
        <Demo data={currData} />
      </main>
    </div>
  );
}

export default App;
