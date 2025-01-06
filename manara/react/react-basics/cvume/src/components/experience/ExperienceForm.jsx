import "../../styles/ExperienceForm.css";

export default function ExperienceForm({ allData, expData, onChange }) {
  function handleExpFormInput(e) {
    const property = e.target.id;
    const newExperience = { ...expData, [property]: e.target.value };

    onChange({ ...allData, experience: newExperience });
  }

  return (
    <form className="experience-form">
      <h2>Experience</h2>
      <div className="exp-input-group">
        <label htmlFor="coName">Company Name</label>
        <input
          type="text"
          id="coName"
          placeholder="Enter Company Name"
          autoComplete="off"
          onChange={handleExpFormInput}
        />
      </div>
      <div className="exp-input-group">
        <label htmlFor="jobTitle">Position Title</label>
        <input
          type="text"
          id="jobTitle"
          placeholder="Entre Position Title"
          autoComplete="off"
          onChange={handleExpFormInput}
        />
      </div>
      <div className="exp-input-group exp-date">
        <div className="date-input-group">
          <label htmlFor="expStartDate">Start Date</label>
          <input
            type="text"
            id="expStartDate"
            placeholder="Enter Start Date"
            autoComplete="off"
            onChange={handleExpFormInput}
          />
        </div>
        <div className="date-input-group">
          <label htmlFor="expEndDate">End Date</label>
          <input
            type="text"
            id="expEndDate"
            placeholder="Enter End Date"
            autoComplete="off"
            onChange={handleExpFormInput}
          />
        </div>
      </div>
      <div className="exp-input-group">
        <label htmlFor="expLocation">Location</label>
        <input
          type="text"
          id="expLocation"
          placeholder="Enter Location"
          autoComplete="off"
          onChange={handleExpFormInput}
        />
      </div>

      <div className="exp-input-group">
        <label htmlFor="jobDesc">Description</label>
        <textarea
          id="jobDesc"
          placeholder="Enter Description"
          autoComplete="off"
          onChange={handleExpFormInput}></textarea>
      </div>

      <div className="exp-btns-group">
        <button className="delete" type="button">
          Delete
        </button>
        <div className="exp-main-btns">
          <button className="cancel" type="button">
            Cancel
          </button>
          <button className="save" type="button">
            Save
          </button>
        </div>
      </div>
    </form>
  );
}
