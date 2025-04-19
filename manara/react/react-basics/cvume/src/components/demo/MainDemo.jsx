const ContactInfo = ({ data }) => <span className="contact-data">{data}</span>;

export default function PersonalDemo({ name, email, phone, location }) {
  return (
    <section className="personal-section">
      <h1 className="name">{name}</h1>
      <div className="personal-contact">
        <ContactInfo data={email} />
        <ContactInfo data={phone} />
        <ContactInfo data={location} />
      </div>
    </section>
  );
}
