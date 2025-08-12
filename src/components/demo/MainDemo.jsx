import { usePersonal } from '../../context/PersonalContext';

const ContactInfo = ({ data }) => <span className='contact-data'>{data}</span>;

export default function PersonalDemo() {
  const { personalData } = usePersonal();

  return (
    <section className='personal-section'>
      <h1 className='name'>{personalData.name}</h1>
      <div className='personal-contact'>
        <ContactInfo data={personalData.email} />
        <ContactInfo data={personalData.phone} />
        <ContactInfo data={personalData.location} />
      </div>
    </section>
  );
}
