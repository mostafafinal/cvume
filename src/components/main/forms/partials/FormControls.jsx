import '../../../../styles/FormControls.css';

const FormControls = ({ onSave, onCancel, onDelete }) => (
  <div className='btns-group'>
    <button className='delete-btn' type='button' onClick={onDelete}>
      Delete
    </button>
    <div className='main-btns'>
      <button className='cancel' type='button' onClick={onCancel}>
        Cancel
      </button>
      <button className='save' type='submit' onClick={onSave}>
        Save
      </button>
    </div>
  </div>
);

export default FormControls;
