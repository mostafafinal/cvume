import MainTitle from "./forms/partials/MainTitle";
import CreateForm from "./forms/CreateForm";
import AddedItem from "./AddedItem";
import AddItem from "./AddItem";
import { v4 } from "uuid";
import { useState } from "react";

const Experience = ({ data, onChange }) => {
  const [addExp, setAddExp] = useState(false);
  const [currExpId, setCurrExpId] = useState(null);

  const currExp =
    currExpId && data.savedExperience.find((item) => item.id === currExpId);

  const handleDataChange = (e) => {
    const prop = e.target.id;

    currExpId
      ? onChange((prev) => ({
          ...prev,
          savedExperience: [
            ...prev.savedExperience.map((exp) => {
              if (exp.id === currExpId)
                return { ...exp, [prop]: e.target.value };
            }),
          ],
        }))
      : onChange((prev) => ({
          ...prev,
          experience: { ...prev.experience, [prop]: e.target.value },
        }));
  };

  const handleOnSave = (e) => {
    e.preventDefault();

    currExpId
      ? setCurrExpId(null)
      : onChange((prev) => ({
          ...prev,
          savedExperience: [
            ...prev.savedExperience,
            { ...data.experience, id: v4() },
          ],
          experience: {},
        }));

    setAddExp(!addExp);
  };

  const handleOnEdit = (itemId) => {
    setCurrExpId(itemId);
    setAddExp(true);
  };

  const handleOnCancel = () => {
    if (currExpId) {
      setAddExp(!addExp);
      setCurrExpId(null);

      return;
    }
    Object.keys(data.experience).length > 0 &&
      onChange((prev) => ({
        ...prev,
        experience: {},
      }));
    setAddExp(!addExp);
  };

  const handleOnDelete = () => {
    if (currExpId) {
      onChange((data) => ({
        ...data,
        savedExperience: [
          ...data.savedExperience.filter((item) => item.id !== currExpId),
        ],
      }));

      setCurrExpId(null);
      setAddExp(!addExp);

      return;
    }

    onChange((prev) => ({
      ...prev,
      experience: {},
    }));
    setAddExp(!addExp);
  };

  return (
    <div className="main-section">
      <MainTitle title={"Experience"} />
      {addExp && (
        <CreateForm
          placeholder={{ name: "Job Title", brief: "Company" }}
          onChange={(e) => handleDataChange(e, currExpId)}
          onSave={handleOnSave}
          onCancel={handleOnCancel}
          onDelete={handleOnDelete}
          currItem={currExp}
          currDataId={currExpId}
        />
      )}
      {!addExp &&
        data.savedExperience.map((exp) => (
          <AddedItem
            key={exp.id}
            title={exp.name}
            onEdit={() => handleOnEdit(exp.id)}
          />
        ))}
      {!addExp && (
        <AddItem title={"Add Experience"} onAdd={() => setAddExp(!addExp)} />
      )}
    </div>
  );
};

export default Experience;
