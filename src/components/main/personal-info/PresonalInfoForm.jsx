import { usePersonal } from '../../../context/PersonalContext';
import MainTitle from '../forms/partials/MainTitle';
import '../../../styles/PersonalInfoForm.css';

export default function PresonalInfoForm() {
  const { personalData, dispatch } = usePersonal();

  const handleDataChange = e => {
    dispatch({
      type: 'change',
      prop: e.target.id,
      value: e.target.value,
    });
  };

  return (
    <form className='personal-info-form'>
      <MainTitle title={'Personal Details'} />
      <div className='personal-input-group'>
        <label htmlFor='name'>Full Name</label>
        <input
          type='text'
          id='name'
          placeholder='First and last name'
          autoComplete='off'
          value={personalData.name}
          onChange={handleDataChange}
        />
      </div>
      <div className='personal-input-group'>
        <label htmlFor='email'>Email</label>
        <input
          type='text'
          id='email'
          placeholder='Enter email'
          autoComplete='off'
          value={personalData.email}
          onChange={handleDataChange}
        />
      </div>
      <div className='personal-input-group'>
        <label htmlFor='phone'>Phone number</label>
        <input
          type='text'
          id='phone'
          placeholder='Enter phone number'
          autoComplete='off'
          value={personalData.phone}
          onChange={handleDataChange}
        />
      </div>
      <div className='personal-input-group'>
        <label htmlFor='location'>Location</label>
        <input
          type='text'
          id='location'
          placeholder='City, Country'
          autoComplete='off'
          value={personalData.location}
          onChange={handleDataChange}
        />
      </div>
    </form>
  );
}
