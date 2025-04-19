import { useState } from "react";
import Demo from "./demo/Demo";
import PresonalInfoForm from "./main/personal-info/PresonalInfoForm";
import data from "./data";
import "./../styles/App.css";

function App() {
  const [currdata, setCurrData] = useState(data);

  return (
    <div className="main-container">
      <nav>
        <PresonalInfoForm data={currdata} onChange={setCurrData} />
      </nav>
      <main>
        <Demo data={currdata} />
      </main>
    </div>
  );
}

export default App;
