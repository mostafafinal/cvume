import Demo from './demo/Demo';
import PresonalInfoForm from './main/personal-info/PresonalInfoForm';
import Education from './main/education/Education';
import Experience from './main/Experience';
import { useState } from 'react';
import './../styles/App.css';
import EduProvider from '../context/EduContext';

function App() {
  const [accordion, setAccordion] = useState(1);
  const [edit, setEdit] = useState(undefined);

  return (
    <EduProvider>
      <div className='main-container'>
        <nav>
          {/* <PresonalInfoForm data={currData} onChange={setCurrData} /> */}
          {(edit === undefined || edit === 'edu') && (
            <Education
              show={accordion}
              onShow={setAccordion}
              isEdit={() => setEdit(e => (e === undefined ? 'edu' : undefined))}
            />
          )}
          {/* {(edit === undefined || edit === 'exp') && (
          <Experience
          data={currData}
          show={accordion}
          onChange={setCurrData}
          onShow={setAccordion}
          isEdit={() => setEdit(e => (e === undefined ? 'exp' : undefined))}
          />
          )} */}
        </nav>
        <main>
          <Demo />
        </main>
      </div>
    </EduProvider>
  );
}

export default App;
