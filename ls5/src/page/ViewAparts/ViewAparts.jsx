import { memo } from 'react';
import { useNavigate } from 'react-router-dom';

const ViewAparts = () => {
    const navigate = useNavigate();

    const data = JSON.parse(localStorage.getItem('apartFull')) || {}

    const home = () => {
        navigate("/")
    }

  return (
    <div>
      <h2>Квартира</h2>
      <p><strong>Адрес:</strong> {data.address}</p>
      <p><strong>Дом:</strong> {data.houseNum}</p>
      <p><strong>Площадь:</strong> {data.square} м²</p>
      <p><strong>Описание:</strong> {data.desc}</p>
      <button onClick={home}>На главную</button>
    </div>
  );
};

export default memo(ViewAparts);