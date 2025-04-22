import MainTitle from "../forms/partials/MainTitle";
import CreateForm from "../forms/CreateForm";
import AddedItem from "../AddedItem";
import AddItem from "../AddItem";
import { v4 } from "uuid";
import { useState } from "react";

//TODO: Add a state for the current education

const Eduction = ({ data, onChange }) => {
  const [addEdu, setAddEdu] = useState(false);
  const [currEduId, setCurrEduId] = useState(null);

  const currEdu =
    currEduId && data.savedEducation.find((item) => item.id === currEduId);

  const handleDataChange = (e) => {
    const prop = e.target.id;

    currEduId
      ? onChange((prev) => ({
          ...prev,
          savedEducation: [
            ...prev.savedEducation.map((edu) => {
              if (edu.id === currEduId)
                return { ...edu, [prop]: e.target.value };
            }),
          ],
        }))
      : onChange((prev) => ({
          ...prev,
          education: { ...prev.education, [prop]: e.target.value },
        }));
  };

  const handleOnSave = (e) => {
    e.preventDefault();

    currEduId
      ? setCurrEduId(null)
      : onChange((prev) => ({
          ...prev,
          savedEducation: [
            ...prev.savedEducation,
            { ...data.education, id: v4() },
          ],
          education: {},
        }));

    setAddEdu(!addEdu);
  };

  const handleOnEdit = (itemId) => {
    setCurrEduId(itemId);
    setAddEdu(true);
  };

  const handleOnCancel = () => {
    if (currEduId) {
      setAddEdu(!addEdu);
      setCurrEduId(null);

      return;
    }
    Object.keys(data.education).length > 0 &&
      onChange((prev) => ({
        ...prev,
        education: {},
      }));
    setAddEdu(!addEdu);
  };

  const handleOnDelete = () => {
    if (currEduId) {
      onChange((data) => ({
        ...data,
        savedEducation: [
          ...data.savedEducation.filter((item) => item.id !== currEduId),
        ],
      }));

      setCurrEduId(null);
      setAddEdu(!addEdu);

      return;
    }

    onChange((prev) => ({
      ...prev,
      education: {},
    }));
    setAddEdu(!addEdu);
  };

  return (
    <div className="main-section">
      <MainTitle title={"Education"} />
      {addEdu && (
        <CreateForm
          placeholder={{ name: "University Name", brief: "Degree" }}
          onChange={(e) => handleDataChange(e, currEduId)}
          onSave={handleOnSave}
          onCancel={handleOnCancel}
          onDelete={handleOnDelete}
          currItem={currEdu}
          currDataId={currEduId}
        />
      )}
      {!addEdu &&
        data.savedEducation.map((edu) => (
          <AddedItem
            key={edu.id}
            title={edu.name}
            onEdit={() => handleOnEdit(edu.id)}
          />
        ))}
      {!addEdu && (
        <AddItem title={"Add Education"} onAdd={() => setAddEdu(!addEdu)} />
      )}
    </div>
  );
};

export default Eduction;
