import Data from "../data";

export default function EducationForm({ allData, eduData, onChange, onSave }) {
  function handleEduFormInput(e) {
    const property = e.target.id;
    const newEducation = { ...eduData, [property]: e.target.value };

    onChange({ ...allData, education: newEducation });
  }

  function addSavedEdu() {
    const allInputs = document.querySelectorAll(".education-form input");
    const newEduData = {};

    allInputs.forEach((input) => (newEduData[input.id] = input.value));

    Data.savedEduData.push(newEduData);
  }

  function resetCurrEduData() {
    const eduData = Object.keys(allData.education);

    eduData.forEach((key) => (allData.education[key] = ""));
  }

  function handleSubmittedData(e) {
    e.preventDefault();

    addSavedEdu();

    resetCurrEduData();

    e.target.reset();

    onSave(false);
  }

  return (
    <form className="education-form" onSubmit={handleSubmittedData}>
      <div className="edu-input-group">
        <label htmlFor="uniName">University</label>
        <input
          type="text"
          id="uniName"
          placeholder="Enter Unversity"
          autoComplete="off"
          onChange={handleEduFormInput}
        />
      </div>
      <div className="edu-input-group">
        <label htmlFor="eduDegree">Degree</label>
        <input
          type="text"
          id="eduDegree"
          placeholder="Entre Degree / Field Of Study"
          autoComplete="off"
          onChange={handleEduFormInput}
        />
      </div>
      <div className="edu-input-group edu-date">
        <div className="date-input-group">
          <label htmlFor="eduStartDate">Start Date</label>
          <input
            type="text"
            id="eduStartDate"
            placeholder="Enter Start Date"
            autoComplete="off"
            onChange={handleEduFormInput}
          />
        </div>
        <div className="date-input-group">
          <label htmlFor="eduEndDate">End Date</label>
          <input
            type="text"
            id="eduEndDate"
            placeholder="Enter End Date"
            autoComplete="off"
            onChange={handleEduFormInput}
          />
        </div>
      </div>
      <div className="edu-input-group">
        <label htmlFor="eduLocation">Location</label>
        <input
          type="text"
          id="eduLocation"
          placeholder="Enter Location"
          autoComplete="off"
          onChange={handleEduFormInput}
        />
      </div>
      <div className="edu-btns-group">
        <button className="delete" type="button">
          Delete
        </button>
        <div className="edu-main-btns">
          <button className="cancel" type="button">
            Cancel
          </button>
          <button className="save" type="submit">
            Save
          </button>
        </div>
      </div>
    </form>
  );
}
