import { useExp } from '../../../context/ExpContext';
import SectionDemo from './BodyDemo';

const ExpDemo = () => {
  const { expData } = useExp();

  return <SectionDemo title={'Experience'} currData={expData.data} />;
};

export default ExpDemo;
