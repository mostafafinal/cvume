import FormControls from "./partials/FormControls";
import "../../../styles/CreateForm.css";

const CreateForm = ({
  placeholder,
  onChange,
  onSave,
  onCancel,
  onDelete,
  currItem,
  currDataId,
}) => {
  return (
    <form className="form">
      <div className="form-input-group">
        <label htmlFor="name">{placeholder.name}</label>
        <input
          type="text"
          id="name"
          placeholder={placeholder.name}
          autoComplete="off"
          value={currDataId ? currItem.name : undefined}
          onChange={(e) => onChange(e)}
        />
      </div>
      <div className="form-input-group">
        <label htmlFor="brief">{placeholder.brief}</label>
        <input
          type="text"
          id="brief"
          placeholder={placeholder.brief}
          autoComplete="off"
          value={currDataId ? currItem.brief : undefined}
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
            value={currDataId ? currItem.stDate : undefined}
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
            value={currDataId ? currItem.enDate : undefined}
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
          value={currDataId ? currItem.location : undefined}
          onChange={(e) => onChange(e)}
        />
      </div>
      <FormControls onSave={onSave} onCancel={onCancel} onDelete={onDelete} />
    </form>
  );
};

export default CreateForm;
