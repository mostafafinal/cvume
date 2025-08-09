import PersonalnfoDemo from './MainDemo';
import SectionDemo from './body-demo/BodyDemo';
import '../../styles/Demo.css';
import EduDemo from './body-demo/EduDemo';

export default function Demo() {
  return (
    <>
      {/* <PersonalnfoDemo {...data.personal} /> */}

      <EduDemo />
      {/* <SectionDemo
        title={'Experience'}
        currData={data.experience}
        savedData={data.savedExperience}
      /> */}
    </>
  );
}
