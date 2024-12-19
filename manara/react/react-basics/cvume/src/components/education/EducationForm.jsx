import "../../styles/EducationForm.css";

export default function EducationForm({ data, onChange }) {
  function handleEduUniversity(e) {
    onChange({ ...data, uniName: e.target.value });
  }
  function handleEduDegree(e) {
    const item = e.target.id;
    onChange({ ...data, [item]: e.target.value });
    console.log(item);
  }
  function handleEduStartDate(e) {
    onChange({ ...data, startDate: e.target.value });
  }
  function handleEduEndDate(e) {
    onChange({ ...data, endDate: e.target.value });
  }
  function handleEduLocation(e) {
    onChange({ ...data, location: e.target.value });
  }

  return (
    <form className="education-form">
      <h2>Education</h2>
      <div className="edu-input-group">
        <label htmlFor="uniName">University</label>
        <input
          type="text"
          id="uniName"
          placeholder="Enter Unversity"
          autoComplete="off"
          onChange={handleEduUniversity}
        />
      </div>
      <div className="edu-input-group">
        <label htmlFor="eduDegree">Degree</label>
        <input
          type="text"
          id="eduDegree"
          placeholder="Entre Degree / Field Of Study"
          autoComplete="off"
          onChange={handleEduDegree}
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
            onChange={handleEduStartDate}
          />
        </div>
        <div className="date-input-group">
          <label htmlFor="eduEndDate">End Date</label>
          <input
            type="text"
            id="eduEndDate"
            placeholder="Enter End Date"
            autoComplete="off"
            onChange={handleEduEndDate}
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
          onChange={handleEduLocation}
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
          <button className="save" type="button">
            Save
          </button>
        </div>
      </div>
    </form>
  );
}
