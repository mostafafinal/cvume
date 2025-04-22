import { Fragment } from "react";
import BodyInfo from "./partials/BodyInfo";
import BodyTitle from "./partials/BodyTitle";

export default function SectionDemo({ title, currData, savedData }) {
  return (
    <section className="body-section">
      <BodyTitle title={title} />
      {Object.keys(currData).length > 0 && <BodyInfo {...currData} />}
      {savedData.length > 0 &&
        savedData.map((info) => (
          <Fragment key={info.id}>
            <BodyInfo {...info} />
          </Fragment>
        ))}
    </section>
  );
}
