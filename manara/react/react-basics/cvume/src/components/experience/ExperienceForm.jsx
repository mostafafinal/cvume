import "../../styles/ExperienceForm.css";

export default function ExperienceForm({ data, onChange }) {
  function handleExpCoName(e) {
    onChange({ ...data, coName: e.target.value });
  }
  function handleExpJobPosition(e) {
    onChange({ ...data, jobTitle: e.target.value });
  }
  function handleExpStartDate(e) {
    onChange({ ...data, startDate: e.target.value });
  }
  function handleExpEndDate(e) {
    onChange({ ...data, endDate: e.target.value });
  }
  function handleExpLocation(e) {
    onChange({ ...data, location: e.target.value });
  }
  function handleExpJobDesc(e) {
    onChange({ ...data, jobDesc: e.target.value });
  }

  return (
    <form className="experience-form">
      <h2>Experience</h2>
      <div className="exp-input-group">
        <label htmlFor="coname">Company Name</label>
        <input
          type="text"
          id="coname"
          placeholder="Enter Company Name"
          autoComplete="off"
          onChange={handleExpCoName}
        />
      </div>
      <div className="exp-input-group">
        <label htmlFor="exp-position">Position Title</label>
        <input
          type="text"
          id="exp-position"
          placeholder="Entre Position Title"
          autoComplete="off"
          onChange={handleExpJobPosition}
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
            onChange={handleExpStartDate}
          />
        </div>
        <div className="date-input-group">
          <label htmlFor="expEndDate">End Date</label>
          <input
            type="text"
            id="expEndDate"
            placeholder="Enter End Date"
            autoComplete="off"
            onChange={handleExpEndDate}
          />
        </div>
      </div>
      <div className="exp-input-group">
        <label htmlFor="exp-location">Location</label>
        <input
          type="text"
          id="exp-location"
          placeholder="Enter Location"
          autoComplete="off"
          onChange={handleExpLocation}
        />
      </div>

      <div className="exp-input-group">
        <label htmlFor="exp-description">Description</label>
        <textarea
          id="exp-description"
          placeholder="Enter Description"
          autoComplete="off"
          onChange={handleExpJobDesc}></textarea>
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
