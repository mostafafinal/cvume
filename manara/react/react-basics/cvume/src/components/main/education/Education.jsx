import MainTitle from "../creare-form/partials/MainTitle";
import CreateForm from "../creare-form/CreateForm";
import { v4 } from "uuid";

const Eduction = ({ data, onChange }) => {
  const handleDataChange = (e) => {
    const prop = e.target.id;

    onChange((prev) => ({
      ...prev,
      education: { ...prev.education, [prop]: e.target.value },
    }));
  };

  const handleOnSave = (e) => {
    e.preventDefault();

    onChange((prev) => ({
      ...prev,
      savedEducation: [...prev.savedEducation, { ...data.education, id: v4() }],
      education: {},
    }));
  };

  return (
    <div className="main-section">
      <MainTitle title={"Education"} />
      <CreateForm
        placeholder={{ name: "University Name", brief: "Degree" }}
        onChange={handleDataChange}
        onSave={handleOnSave}
      />
    </div>
  );
};

export default Eduction;
