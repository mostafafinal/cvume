import "../../../../styles/MainTitle.css";

const MainTitle = ({ title, onShow }) => (
  <h2 className="main-title" onClick={onShow}>
    {title}
  </h2>
);

export default MainTitle;
