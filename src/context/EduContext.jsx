import { createContext, useContext, useReducer } from 'react';
import { eduData } from '../components/data';
import eduReducer from '../reducer/eduReducer';

const INITIAL_STATE = eduData;

const EduContext = createContext(INITIAL_STATE);

export const useEdu = () => useContext(EduContext);

const EduProvider = ({ children }) => {
  const [eduData, dispatch] = useReducer(eduReducer, INITIAL_STATE);

  return (
    <EduContext.Provider value={{ eduData, dispatch }}>
      {children}
    </EduContext.Provider>
  );
};

export default EduProvider;
