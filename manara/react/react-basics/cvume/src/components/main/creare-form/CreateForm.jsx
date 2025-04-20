import FormControls from "./partials/FormControls";
import "../../../styles/CreateForm.css";

const CreateForm = ({ placeholder, onChange, onSave }) => (
  <form className="form">
    <div className="form-input-group">
      <label htmlFor="name">University</label>
      <input
        type="text"
        id="name"
        placeholder={placeholder.name}
        autoComplete="off"
        onChange={(e) => onChange(e)}
      />
    </div>
    <div className="form-input-group">
      <label htmlFor="brief">Degree</label>
      <input
        type="text"
        id="brief"
        placeholder={placeholder.brief}
        autoComplete="off"
        onChange={(e) => onChange(e)}
      />
    </div>
    <div className="form-input-group form-date">
      <div className="date-input-group">
        <label htmlFor="stDate">Start Date</label>
        <input
          type="text"
          id="stDate"
          placeholder="Enter Start Date"
          autoComplete="off"
          onChange={(e) => onChange(e)}
        />
      </div>
      <div className="date-input-group">
        <label htmlFor="enDate">End Date</label>
        <input
          type="text"
          id="enDate"
          placeholder="Enter End Date"
          autoComplete="off"
          onChange={(e) => onChange(e)}
        />
      </div>
    </div>
    <div className="form-input-group">
      <label htmlFor="location">Location</label>
      <input
        type="text"
        id="location"
        placeholder="Enter Location"
        autoComplete="off"
        onChange={(e) => onChange(e)}
      />
    </div>
    <FormControls onSave={onSave} />
  </form>
);

export default CreateForm;
