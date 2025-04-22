const SpatioTemp = ({ stDate, enDate, location }) => (
  <div className="body-spatiotemp">
    <div className="spatiotemp-date">
      {stDate}
      {enDate && " – " + enDate}
    </div>
    <div className="spatiotemp-location">{location}</div>
  </div>
);

const Meta = ({ metaTitle, metaBrief, metaDesc = "" }) => (
  <div className="body-meta">
    <h4 className="meta-title">{metaTitle}</h4>
    <span className="meta-brief">{metaBrief}</span>
    <p className="meta-desc">{metaDesc}</p>
  </div>
);

const BodyInfo = ({ name, brief, stDate, enDate, location, desc = "" }) => (
  <div className="body-container">
    <SpatioTemp stDate={stDate} enDate={enDate} location={location} />
    <Meta metaTitle={name} metaBrief={brief} metaDesc={desc} />
  </div>
);

export default BodyInfo;
