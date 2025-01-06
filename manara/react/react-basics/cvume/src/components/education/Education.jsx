import Data from "../data";
import EducationForm from "./EducationForm";
import { useState } from "react";
import "../../styles/Education.css";

export default function Eduction({ allData, eduData, onChange }) {
  const [addEdu, setAddEdu] = useState(false);

  return (
    <div className="education-section">
      <h2>Education</h2>
      {addEdu && (
        <EducationForm
          allData={allData}
          eduData={eduData}
          onChange={onChange}
          onSave={setAddEdu}
        />
      )}
      {!addEdu &&
        Data.savedEduData.map((edu) => (
          <div className={edu.uniName} key={edu.uniName}>
            {edu.uniName}
          </div>
        ))}
      {!addEdu && (
        <button className="addEdu" onClick={() => setAddEdu(true)}>
          Add Education
        </button>
      )}
    </div>
  );
}
