import PersonalnfoDemo from "./PersonalInfoDemo";
import EducationDemo from "./EducationDemo";
import ExperienceDemo from "./ExperienceDemo";
import "../../styles/Demo.css";

export default function Demo({ personal, education, experience }) {
  return (
    <>
      <PersonalnfoDemo {...personal} />
      <EducationDemo {...education} />
      <ExperienceDemo {...experience} />
    </>
  );
}
