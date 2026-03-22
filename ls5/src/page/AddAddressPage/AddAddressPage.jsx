import { memo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css'

const AddAddressPage = () => {
    const navigate = useNavigate();

    const [address, setAddress] = useState('')
    const [houseNum, setHouseNum] = useState('')
    const [square, setSquare] = useState('')

    const handleSumbit = (e) => {
      e.preventDefault();

      const data = {
        address,
        houseNum,
        square,
      }
      localStorage.setItem('apartAddress', JSON.stringify(data))

      navigate('/add_description_apart')
    }


  return (
    <div className='sec_page'>
      <h3>Подробее о квартире</h3>
      <form  onSubmit={handleSumbit} className='sec_input'>
      <input onChange={(e) => setAddress(e.target.value)} value={address} type="text" placeholder='адрес' required/>
      <input onChange={(e) => setHouseNum(e.target.value)} value={houseNum} type="text" placeholder='номер дома' required/>
      <input onChange={(e) => setSquare(e.target.value)} value={square} type="text" placeholder='площадь квартиры (в м²)' required/>
      <button type='submit'>next</button>
      </form>
    </div>
  );
};

export default memo(AddAddressPage);