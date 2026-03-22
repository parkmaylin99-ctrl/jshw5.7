import React, { useEffect, useState } from "react";

const MainData = () => {
  const [count, set_count] = useState(0);

  const [updated_plus, set_updated_plus] = useState(0);
  const [updated_minus, set_updated_minus] = useState(0);

  useEffect(() => {
    set_count("");
  }, [updated_plus]);

  useEffect(() => {
    set_count(count - 1);
  }, [updated_minus]);
  /// массив зависимостей

  return (
    <div>
      <button onClick={() => set_updated_minus(updated_minus - 1)}>-</button>
      <p>{count}</p>
      <button onClick={() => set_updated_plus(updated_plus + 1)}>+</button>
    </div>
  );
};

export default MainData;