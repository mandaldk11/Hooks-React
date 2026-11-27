import React, { useEffect, useRef, useState } from 'react';

function Useref() {
  const [value, setValue] = useState(0);
  // const [count, setCount] = useState(0);

  // infinite loop

  // useEffect(()=>{
  //   setValue(value+1)
  // })

  const count = useRef(0);

  useEffect(() => {
    count.current = count.current + 1;
  });

  const inputRef=useRef()
  const handleClick=()=>{
   inputRef.current.style.background="red"
    
  }


  return (
    <div>
      <h1>{value}</h1>
      <button onClick={() => setValue((prev) => prev + 1)}>Increment</button>
      <button onClick={() => setValue((prev) => prev - 1)}>Decrement</button>
      <h1>UseRef</h1>
      <h1>count-{count.current}</h1>
      <input type="text" name="" id="" ref={inputRef} />
      <button onClick={handleClick}>Click-Me</button>
    </div>
  );
}

export default Useref;