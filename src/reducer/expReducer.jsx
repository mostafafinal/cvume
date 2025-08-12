const expReducer = (expData, action) => {
  switch (action.type) {
    case 'create':
      return {
        ...expData,
        data: [...expData.data, { id: action.id, ...expData.newExp }],
      };

    case 'change':
      return {
        ...expData,
        data: expData.data.map(e => {
          if (e.id == action.item.id)
            return { ...action.item, [action.prop]: action.value };

          return e;
        }),
      };

    case 'backup':
      return { ...expData, backup: expData.data.find(i => i.id == action.id) };

    case 'restore_backup':
      return {
        ...expData,
        data: expData.data.map(i => {
          if (i.id == expData.backup.id) return { ...expData.backup };

          return i;
        }),
        backup: {},
      };

    case 'delete_backup':
      return {
        ...expData,
        backup: {},
      };

    case 'delete':
      return {
        ...expData,
        data: expData.data.filter(e => e.id != action.id),
        backup: {},
      };
  }
};

export default expReducer;
