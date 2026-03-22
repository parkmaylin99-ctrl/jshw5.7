import { memo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css'

const AddDescriptionApart = () => {
    const navigate = useNavigate();

    const [desc, setDesc] = useState('')

    const handleSubmit = (e) => {
      e.preventDefault()

      const addressData = JSON.parse(localStorage.getItem('apartAddress'))

      const fullData = {
        ...addressData,
        desc,
      }

      localStorage.setItem('apartFull', JSON.stringify(fullData))

      navigate('/view_apart')
    }

  return (
    <div className='desc'>
      <p>Описание для квартиры</p>
      <form onSubmit={handleSubmit}>
      <textarea onChange={(e) => setDesc(e.target.value)} placeholder='Введите описание квартиры' name="description" id="description" ></textarea>
      <button type='submit'>Добавить квартиру</button>
      </form>
    </div>
  );
};

export default memo(AddDescriptionApart);