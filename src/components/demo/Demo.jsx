import PersonalnfoDemo from './MainDemo';
import '../../styles/Demo.css';
import EduDemo from './body-demo/EduDemo';
import ExpDemo from './body-demo/ExpDemo';

export default function Demo() {
  return (
    <>
      {/* <PersonalnfoDemo {...data.personal} /> */}

      <EduDemo />
      <ExpDemo />
    </>
  );
}
