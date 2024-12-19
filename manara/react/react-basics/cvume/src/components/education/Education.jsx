import "../../styles/Education.css";

export default function Education() {
  return (
    <form className="education-form">
      <h2>Education</h2>
      <div className="edu-input-group">
        <label htmlFor="university">University</label>
        <input
          type="text"
          id="university"
          placeholder="Enter Unversity"
          autoComplete="off"
        />
      </div>
      <div className="edu-input-group">
        <label htmlFor="edu-degree">Degree</label>
        <input
          type="text"
          id="edu-degree"
          placeholder="Entre Degree / Field Of Study"
          autoComplete="off"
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
          />
        </div>
        <div className="date-input-group">
          <label htmlFor="eduEndDate">End Date</label>
          <input
            type="text"
            id="eduEndDate"
            placeholder="Enter End Date"
            autoComplete="off"
          />
        </div>
      </div>
      <div className="edu-input-group">
        <label htmlFor="edu-location">Location</label>
        <input
          type="text"
          id="edu-location"
          placeholder="Enter Location"
          autoComplete="off"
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
