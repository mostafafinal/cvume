import "../../styles/AddedItem.css";

const AddedItem = ({ title, onEdit }) => (
  <h4 className="added-item" onClick={onEdit}>
    {title}
  </h4>
);

export default AddedItem;
