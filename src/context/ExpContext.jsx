import { createContext, useContext, useReducer } from 'react';
import { expData } from '../components/data';
import expReducer from '../reducer/expReducer';

const INITIAL_STATE = expData;

const ExpContext = createContext(INITIAL_STATE);

export const useExp = () => useContext(ExpContext);

const ExpProvider = ({ children }) => {
  const [expData, dispatch] = useReducer(expReducer, INITIAL_STATE);

  return (
    <ExpContext.Provider value={{ expData, dispatch }}>
      {children}
    </ExpContext.Provider>
  );
};

export default ExpProvider;
