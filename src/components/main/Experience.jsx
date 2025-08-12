import MainTitle from './forms/partials/MainTitle';
import CreateForm from './forms/CreateForm';
import AddedItem from './AddedItem';
import AddItem from './AddItem';
import { useState } from 'react';
import { useExp } from '../../context/ExpContext';
import { v4 } from 'uuid';

const Experience = ({ show, isEdit, onShow }) => {
  const { expData, dispatch } = useExp();
  const [editExp, setEditExp] = useState(false);
  const [currExpId, setCurrExpId] = useState(null);

  const currExp = currExpId && expData.data.find(item => item.id === currExpId);

  const handleNewExp = () => {
    const id = v4();

    dispatch({
      type: 'create',
      id: id,
    });

    setCurrExpId(id);
  };

  const handleDataChange = e => {
    dispatch({
      type: 'change',
      item: currExp,
      prop: e.target.id,
      value: e.target.value,
    });
  };

  const handleAddItem = () => {
    handleNewExp();
    setEditExp(!editExp);
    isEdit();
  };

  const handleOnSave = e => {
    e.preventDefault();

    isEdit();
    setEditExp(!editExp);

    setEditExp(null);

    if (expData.backup.id)
      dispatch({
        type: 'delete_backup',
      });
  };

  const handleOnEdit = itemId => {
    setCurrExpId(itemId);

    dispatch({
      type: 'backup',
      id: itemId,
    });

    setEditExp(!editExp);
    isEdit();
  };

  const handleOnCancel = () => {
    isEdit();
    setEditExp(!editExp);

    if (expData.backup.id)
      return dispatch({
        type: 'restore_backup',
      });

    dispatch({
      type: 'delete',
      id: currExp.id,
    });
  };

  const handleOnDelete = () => {
    isEdit();

    dispatch({ type: 'delete', id: currExp.id });

    setEditExp(!editExp);
  };

  const handleSectionShow = () => {
    onShow(prev => (prev === 1 ? 0 : 1));
  };

  return (
    <div className='main-section'>
      <MainTitle title={'Experience'} onShow={handleSectionShow} />
      {editExp && (
        <CreateForm
          placeholder={{ name: 'Job Title', brief: 'Company' }}
          onChange={e => {
            handleDataChange(e, currExp.id);
          }}
          onSave={handleOnSave}
          onCancel={handleOnCancel}
          onDelete={handleOnDelete}
          currItem={currExp}
          currDataId={currExp.id}
        />
      )}

      {!editExp &&
        show === 1 &&
        expData.data.map(exp => (
          <AddedItem
            key={exp.id}
            title={exp.name}
            onEdit={() => handleOnEdit(exp.id)}
          />
        ))}

      {!editExp && show === 1 && (
        <AddItem title={'Experience'} onAdd={handleAddItem} />
      )}
    </div>
  );
};

export default Experience;
