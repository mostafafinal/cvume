import "../../styles/PersonalInfo.css";

export default function PersonalInfo({ data, onChange }) {
  function handlePersonalName(e) {
    onChange({ ...data, name: e.target.value });
  }
  function handlePersonalEmail(e) {
    onChange({ ...data, email: e.target.value });
  }
  function handlePersonalPhone(e) {
    onChange({ ...data, phone: e.target.value });
  }
  function handlePersonalAddress(e) {
    onChange({ ...data, address: e.target.value });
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
          onChange={handlePersonalName}
        />
      </div>
      <div className="personal-input-group">
        <label htmlFor="email">Email</label>
        <input
          type="text"
          id="email"
          placeholder="Enter email"
          autoComplete="off"
          onChange={handlePersonalEmail}
        />
      </div>
      <div className="personal-input-group">
        <label htmlFor="phone">Phone number</label>
        <input
          type="text"
          id="phone"
          placeholder="Enter phone number"
          autoComplete="off"
          onChange={handlePersonalPhone}
        />
      </div>
      <div className="personal-input-group">
        <label htmlFor="address">Address</label>
        <input
          type="text"
          id="address"
          placeholder="City, Country"
          autoComplete="off"
          onChange={handlePersonalAddress}
        />
      </div>
    </form>
  );
}
