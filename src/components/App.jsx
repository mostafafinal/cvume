import { useState } from 'react';
import Demo from './demo/Demo';
import PresonalInfoForm from './main/personal-info/PresonalInfoForm';
import Education from './main/education/Education';
import Experience from './main/Experience';
import EduProvider from '../context/EduContext';
import ExpProvider from '../context/ExpContext';
import PersonalProvider from '../context/PersonalContext';
import './../styles/App.css';

function App() {
  const [accordion, setAccordion] = useState(1);
  const [edit, setEdit] = useState(undefined);

  return (
    <PersonalProvider>
      <EduProvider>
        <ExpProvider>
          <div className='main-container'>
            <nav>
              <PresonalInfoForm />
              {(edit === undefined || edit === 'edu') && (
                <Education
                  show={accordion}
                  onShow={setAccordion}
                  isEdit={() =>
                    setEdit(e => (e === undefined ? 'edu' : undefined))
                  }
                />
              )}
              {(edit === undefined || edit === 'exp') && (
                <Experience
                  show={accordion}
                  onShow={setAccordion}
                  isEdit={() =>
                    setEdit(e => (e === undefined ? 'exp' : undefined))
                  }
                />
              )}
            </nav>
            <main>
              <Demo />
            </main>
          </div>
        </ExpProvider>
      </EduProvider>
    </PersonalProvider>
  );
}

export default App;
