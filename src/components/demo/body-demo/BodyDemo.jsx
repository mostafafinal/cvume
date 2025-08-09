import { Fragment } from 'react';
import BodyInfo from './partials/BodyInfo';
import BodyTitle from './partials/BodyTitle';

export default function SectionDemo({ title, currData }) {
  return (
    <section className='body-section'>
      <BodyTitle title={title} />
      {currData.length > 0 &&
        currData.map(info => (
          <Fragment key={info.id}>
            <BodyInfo {...info} />
          </Fragment>
        ))}
      {/* {Object.keys(currData).length > 0 && <BodyInfo {...currData} />} */}
    </section>
  );
}
