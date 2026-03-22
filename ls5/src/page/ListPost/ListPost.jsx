import { memo } from 'react';
import { useNavigate } from 'react-router-dom';

const ListPost = () => {

    const navigate = useNavigate();
    const next_page = () => {
        navigate('/add_apart_address')
    }

  return (
    <div>
      <h1>О нас</h1>
      <button onClick={next_page}>Добавить квартиру</button>
    </div>
  );
};

export default memo(ListPost);