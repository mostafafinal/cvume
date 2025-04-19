import PersonalnfoDemo from "./MainDemo";
import SectionDemo from "./BodyDemo";
import "../../styles/Demo.css";

export default function Demo({ data }) {
  return (
    <>
      <PersonalnfoDemo {...data.personal} />
      <SectionDemo />
      <SectionDemo />
    </>
  );
}
