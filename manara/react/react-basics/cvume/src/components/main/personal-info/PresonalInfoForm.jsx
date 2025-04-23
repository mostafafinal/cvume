import "../../../styles/PersonalInfoForm.css";
import MainTitle from "../forms/partials/MainTitle";

export default function PresonalInfoForm({ data, onChange }) {
  const handleDataChange = (e) => {
    const prop = e.target.id;

    onChange((prevData) => ({
      ...prevData,
      personal: { ...prevData.personal, [prop]: e.target.value },
    }));
  };

  return (
    <form className="personal-info-form">
      <MainTitle title={"Personal Details"} />
      <div className="personal-input-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          placeholder="First and last name"
          autoComplete="off"
          value={data.personal.name}
          onChange={handleDataChange}
        />
      </div>
      <div className="personal-input-group">
        <label htmlFor="email">Email</label>
        <input
          type="text"
          id="email"
          placeholder="Enter email"
          autoComplete="off"
          value={data.personal.email}
          onChange={handleDataChange}
        />
      </div>
      <div className="personal-input-group">
        <label htmlFor="phone">Phone number</label>
        <input
          type="text"
          id="phone"
          placeholder="Enter phone number"
          autoComplete="off"
          value={data.personal.phone}
          onChange={handleDataChange}
        />
      </div>
      <div className="personal-input-group">
        <label htmlFor="location">Location</label>
        <input
          type="text"
          id="location"
          placeholder="City, Country"
          autoComplete="off"
          value={data.personal.location}
          onChange={handleDataChange}
        />
      </div>
    </form>
  );
}
