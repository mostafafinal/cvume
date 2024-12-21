import EducationForm from "./EducationForm";
import "../../styles/Education.css";

export default function Eduction({ allData, eduData, onChange }) {
  return (
    <div className="education-section">
      <h2>Education</h2>
      <EducationForm allData={allData} eduData={eduData} onChange={onChange} />
    </div>
  );
}
