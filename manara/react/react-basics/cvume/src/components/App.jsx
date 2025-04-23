import { data, demo } from "./data";
import Demo from "./demo/Demo";
import PresonalInfoForm from "./main/personal-info/PresonalInfoForm";
import Education from "./main/education/Education";
import Experience from "./main/Experience";
import { useState } from "react";
import "./../styles/App.css";

function App() {
  const [currData, setCurrData] = useState(demo);
  const [accordion, setAccordion] = useState(1);
  const [edit, setEdit] = useState(undefined);

  return (
    <div className="main-container">
      <nav>
        <PresonalInfoForm data={currData} onChange={setCurrData} />
        {(edit === undefined || edit === "edu") && (
          <Education
            data={currData}
            show={accordion}
            onChange={setCurrData}
            onShow={setAccordion}
            isEdit={() => setEdit((e) => (e === undefined ? "edu" : undefined))}
          />
        )}
        {(edit === undefined || edit === "exp") && (
          <Experience
            data={currData}
            show={accordion}
            onChange={setCurrData}
            onShow={setAccordion}
            isEdit={() => setEdit((e) => (e === undefined ? "exp" : undefined))}
          />
        )}
      </nav>
      <main>
        <Demo data={currData} />
      </main>
    </div>
  );
}

export default App;
