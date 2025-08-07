const eduReducer = (eduData, action) => {
  switch (action.type) {
    case 'create':
      return {
        ...eduData,
        data: [...eduData.data, { id: action.id, ...eduData.newEdu }],
      };

    case 'change':
      return {
        ...eduData,
        data: eduData.data.map(e => {
          if (e.id == action.item.id)
            return { ...action.item, [action.prop]: action.value };

          return e;
        }),
      };

    case 'backup':
      return { ...eduData, backup: eduData.data.find(i => i.id == action.id) };

    case 'restore_backup':
      return {
        ...eduData,
        data: eduData.data.map(i => {
          if (i.id == eduData.backup.id) return { ...eduData.backup };

          return i;
        }),
        backup: {},
      };

    case 'delete_backup':
      return {
        ...eduData,
        backup: {},
      };

    case 'delete': {
      const filtered = eduData.data.filter(e => e.id != action.id);

      console.log('filtered data:', filtered);
      return {
        ...eduData,
        data: filtered,
        backup: {},
      };
    }
  }
};

export default eduReducer;
