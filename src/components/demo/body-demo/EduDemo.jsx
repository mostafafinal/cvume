import { useEdu } from '../../../context/EduContext';
import SectionDemo from './BodyDemo';

const EduDemo = () => {
  const { eduData } = useEdu();

  return <SectionDemo title={'Education'} currData={eduData.data} />;
};

export default EduDemo;
