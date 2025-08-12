import { createContext, useContext, useReducer } from 'react';
import { personalData } from '../components/data';
import personalReducer from '../reducer/personalReducer';

const INITIAL_STATE = personalData;

const PersonalContext = createContext(INITIAL_STATE);

export const usePersonal = () => useContext(PersonalContext);

const PersonalProvider = ({ children }) => {
  const [personalData, dispatch] = useReducer(personalReducer, INITIAL_STATE);

  return (
    <PersonalContext.Provider value={{ personalData, dispatch }}>
      {children}
    </PersonalContext.Provider>
  );
};

export default PersonalProvider;
