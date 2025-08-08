import PersonalnfoDemo from "./MainDemo";
import SectionDemo from "./body-demo/BodyDemo";
import "../../styles/Demo.css";

export default function Demo({ data }) {
  return (
    <>
      <PersonalnfoDemo {...data.personal} />
      <SectionDemo
        title={"Education"}
        currData={data.education}
        savedData={data.savedEducation}
      />
      <SectionDemo
        title={"Experience"}
        currData={data.experience}
        savedData={data.savedExperience}
      />
    </>
  );
}
