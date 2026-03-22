import React, { useState } from "react";

const InputData = () => {
  const [input_text, set_input_text] = useState("");
  const [input_password, set_input_password] = useState("");
  
  const [input_age, set_input_age] = useState("");

  const send_name_fn = () => {
    // console.log(input_text.length);

    if (input_text.length < 3 ) {
      alert("введите что-то больше трех символов");
      return;
    } 
    console.log(input_text);

    if (input_password.length < 5) {
        
      alert("введите пароль больше трех символов");
      return;
    }
     console.log(input_password);
     if(input_age < 18){
        alert("вам меньше 18");
     }

  };

  return (
    <div>
      <input
        type="text"
        value={input_text}
        onChange={(event) => {
          set_input_text(event.target.value);
        }}
      />
      <input
        type="text"
        value={input_password}
        onChange={(event) => {
          set_input_password(event.target.value);
        }}
      />
      
      <input
        type="number"
        value={input_age}
        onChange={(event) => {
          set_input_age(event.target.value);
        }}
      />
      <button onClick={send_name_fn}>send</button>

    </div>
  );
};

export default InputData;