import { v4 } from 'uuid';

const personalData = {
  name: 'Mostafa Ahmed Hasan',
  email: 'mostafafinal55@gmail.com',
  phone: '+201092912952',
  location: 'Egypt, Qena',
};

const eduData = {
  data: [
    {
      id: v4(),
      name: 'South Vallay University',
      brief: 'Bacholer of Arts',
      stDate: '10/2021',
      enDate: 'present',
      location: 'Egypt, Qena',
      desc: '',
    },
  ],
  backup: {},
  newEdu: {
    name: '',
    brief: '',
    stDate: '',
    enDate: '',
    location: '',
    desc: '',
  },
};

const expData = {
  data: [
    {
      id: v4(),
      name: 'Delegate',
      brief: 'Egypt CSR Forum',
      stDate: '03/2022',
      enDate: '04/2022',
      location: 'Egypt, Luxor',
      desc: '',
    },
    {
      id: v4(),
      name: 'Operation Associate',
      brief: 'Noon - The Social Learning Platform',
      stDate: '12/2020',
      enDate: '12/2021',
      location: 'Egypt, El Maadi',
      desc: '',
    },
  ],
  backup: {},
  newExp: {
    name: '',
    brief: '',
    stDate: '',
    enDate: '',
    location: '',
    desc: '',
  },
};

export { eduData, expData, personalData };
