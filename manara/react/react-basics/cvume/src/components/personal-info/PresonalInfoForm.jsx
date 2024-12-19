import "../../styles/PersonalInfoForm.css";

export default function PersonalInfoForm({ data, onChange }) {
  function handlePersonalFormInput(e) {
    const property = e.target.id;
    onChange({ ...data, [property]: e.target.value });
  }

  return (
    <form className="personal-info-form">
      <h2>Personal Details</h2>
      <div className="personal-input-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          placeholder="First and last name"
          autoComplete="off"
          onChange={handlePersonalFormInput}
        />
      </div>
      <div className="personal-input-group">
        <label htmlFor="email">Email</label>
        <input
          type="text"
          id="email"
          placeholder="Enter email"
          autoComplete="off"
          onChange={handlePersonalFormInput}
        />
      </div>
      <div className="personal-input-group">
        <label htmlFor="phone">Phone number</label>
        <input
          type="text"
          id="phone"
          placeholder="Enter phone number"
          autoComplete="off"
          onChange={handlePersonalFormInput}
        />
      </div>
      <div className="personal-input-group">
        <label htmlFor="address">Address</label>
        <input
          type="text"
          id="address"
          placeholder="City, Country"
          autoComplete="off"
          onChange={handlePersonalFormInput}
        />
      </div>
    </form>
  );
}
