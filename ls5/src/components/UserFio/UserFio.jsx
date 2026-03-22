import { memo, useState, useEffect } from 'react';

const UserFio = () => {
    const [data, setData] = useState('Meerim')
    const [surname, setSurname] = useState(0)
    const [lastName, setLastName] = useState(0)

  useEffect(() => {
    setData("Nurbaeva");
  }, [surname]);

  useEffect(() => {
    setData('Nurlanovna');
  }, [lastName]);

  useEffect(() => {
    setData('Meerim');
  }, [lastName]);
  return (
    <div>
        <button onClick={() => setSurname(surname-1)}>Nurbaeva</button>
        <p>{data}</p>
        <button onClick={() => setLastName(lastName+1)}>Nurlanovna</button>
    </div>
  );
};

export default memo(UserFio);