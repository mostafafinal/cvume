const FormControls = ({ onSave }) => (
  <div className="btns-group">
    <button className="delete-btn" type="button">
      Delete
    </button>
    <div className="main-btns">
      <button className="cancel" type="button">
        Cancel
      </button>
      <button className="save" type="submit" onClick={onSave}>
        Save
      </button>
    </div>
  </div>
);

export default FormControls;
