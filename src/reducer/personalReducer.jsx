const expReducer = (personalData, action) => {
  switch (action.type) {
    case 'change':
      return {
        ...personalData,
        [action.prop]: action.value,
      };
  }
};

export default expReducer;
