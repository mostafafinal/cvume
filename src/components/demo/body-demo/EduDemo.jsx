import { useEdu } from '../../../context/EduContext';
import SectionDemo from './BodyDemo';

const EduDemo = () => {
  const { eduData } = useEdu();
  console.log(eduData);
  return <SectionDemo title={'Education'} currData={eduData.data} />;
};

export default EduDemo;
