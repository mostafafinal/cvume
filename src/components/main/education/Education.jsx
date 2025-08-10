import MainTitle from '../forms/partials/MainTitle';
import CreateForm from '../forms/CreateForm';
import AddedItem from '../AddedItem';
import AddItem from '../AddItem';
import { useState } from 'react';
import { useEdu } from '../../../context/EduContext';
import { v4 } from 'uuid';

const Eduction = ({ show, isEdit, onShow }) => {
  const { eduData, dispatch } = useEdu();
  const [editEdu, setEditEdu] = useState(false);
  const [currEduId, setCurrEduId] = useState(null);

  const currEdu = currEduId && eduData.data.find(item => item.id === currEduId);

  const handleNewEdu = () => {
    const id = v4();

    dispatch({
      type: 'create',
      id: id,
    });

    setCurrEduId(id);
  };

  const handleDataChange = e => {
    dispatch({
      type: 'change',
      item: currEdu,
      prop: e.target.id,
      value: e.target.value,
    });
  };

  const handleAddItem = () => {
    handleNewEdu();
    setEditEdu(!editEdu);
    isEdit();
  };

  const handleOnSave = e => {
    e.preventDefault();

    isEdit();
    setEditEdu(!editEdu);

    setEditEdu(null);

    if (eduData.backup.id)
      dispatch({
        type: 'delete_backup',
      });
  };

  const handleOnEdit = itemId => {
    setCurrEduId(itemId);

    dispatch({
      type: 'backup',
      id: itemId,
    });

    setEditEdu(!editEdu);
    isEdit();
  };

  const handleOnCancel = () => {
    isEdit();
    setEditEdu(!editEdu);

    if (eduData.backup.id)
      return dispatch({
        type: 'restore_backup',
      });

    dispatch({
      type: 'delete',
      id: currEdu.id,
    });
  };

  const handleOnDelete = () => {
    isEdit();

    dispatch({ type: 'delete', id: currEdu.id });

    setEditEdu(!editEdu);
  };

  const handleSectionShow = () => {
    onShow(prev => (prev === 1 ? 0 : 1));
  };

  return (
    <div className='main-section'>
      <MainTitle title={'Education'} onShow={handleSectionShow} />
      {editEdu && (
        <CreateForm
          placeholder={{ name: 'University Name', brief: 'Degree' }}
          onChange={e => {
            handleDataChange(e, currEdu.id);
          }}
          onSave={handleOnSave}
          onCancel={handleOnCancel}
          onDelete={handleOnDelete}
          currItem={currEdu}
          currDataId={currEdu.id}
        />
      )}

      {!editEdu &&
        show === 1 &&
        eduData.data.map(edu => (
          <AddedItem
            key={edu.id}
            title={edu.name}
            onEdit={() => handleOnEdit(edu.id)}
          />
        ))}

      {!editEdu && show === 1 && (
        <AddItem title={'Education'} onAdd={handleAddItem} />
      )}
    </div>
  );
};

export default Eduction;
