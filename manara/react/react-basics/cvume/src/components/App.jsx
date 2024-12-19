import PersonalInfo from "./personal-info/PresonalInfo";
import Education from "./education/Education";
import Experience from "./experience/Experience";
import Demo from "./demo/Demo";
import "./../styles/App.css";

function App() {
  return (
    <div className="main-container">
      <nav>
        <PersonalInfo />
        <Education />
        <Experience />
      </nav>
      <main>
        <Demo />
      </main>
    </div>
  );
}

export default App;
