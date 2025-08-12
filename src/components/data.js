import { v4 } from 'uuid';

const data = {
  personal: {
    name: '',
    email: '',
    phone: '',
    location: '',
  },
  education: {
    name: '',
    brief: '',
    stDate: '',
    enDate: '',
    location: '',
    desc: '',
  },
  experience: {
    name: '',
    brief: '',
    stDate: '',
    enDate: '',
    location: '',
    desc: '',
  },
  savedEducation: [],
  savedExperience: [],
};

const demo = {
  personal: {
    name: 'Mostafa Ahmed Hasan',
    email: 'mostafafinal55@gmail.com',
    phone: '+201092912952',
    location: 'Egypt, Qena',
  },
  education: {
    name: '',
    brief: '',
    stDate: '',
    enDate: '',
    location: '',
    desc: '',
  },
  experience: {
    name: '',
    brief: '',
    stDate: '',
    enDate: '',
    location: '',
    desc: '',
  },
  savedEducation: [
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
  savedExperience: [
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

export { data, demo, eduData, expData };
