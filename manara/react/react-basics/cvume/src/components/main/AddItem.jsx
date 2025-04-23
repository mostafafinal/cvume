import "../../styles/AddItem.css";

const AddItem = ({ title, onAdd }) => (
  <button className="add-btn" onClick={onAdd}>
    {title}
  </button>
);

export default AddItem;
