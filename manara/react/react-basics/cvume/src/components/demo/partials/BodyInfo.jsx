const SpatioTemp = () => (
  <div className="body-spatiotemp">
    <div className="spatiotemp-date">08/2020 – present</div>
    <div className="spatiotemp-location">New York City, US</div>
  </div>
);

const Meta = () => (
  <div className="body-meta">
    <h4 className="meta-title">London City University</h4>
    <span className="meta-brief">Bachelors in Economics</span>
    <p className="meta-desc">
      Designed and prototyped user interface patterns for various clients in
      various industries, ranging from self-service apps within the
      telecommunications-sector to mobile games for IOS and Android
    </p>
  </div>
);

const BodyInfo = () => (
  <div className="body-container">
    <SpatioTemp />
    <Meta />
  </div>
);

export default BodyInfo;
