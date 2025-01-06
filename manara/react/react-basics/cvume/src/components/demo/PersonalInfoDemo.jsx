export default function PersonalInfoDemo({ name, email, phone, address }) {
  return (
    <section className="personal-info-section">
      <h1>{name}</h1>
      <div className="personal-contact">
        <span className="email">{email}</span>
        <span className="phone">{phone}</span>
        <span className="address">{address}</span>
      </div>
    </section>
  );
}
