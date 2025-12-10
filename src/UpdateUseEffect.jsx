import React, { useEffect, useState } from "react";

export default function UpdateUseEffect() {
  let [count, setCount] = useState(0);
  let [data, setData] = useState(100);

  const update = () => {
    setCount(count + 5);
  };
  // this is used in functional componant UseEffect it is occures when event hadling , dom manipulation add button click all data.
  useEffect(() => {
    console.log("Count updated:", count);
  }, [count]);
  // you can write the square bracket then update the data
  // it used for a only show the updated value when you write the variable in square
  return (
    <div>
      <h1>Counter is: {count}</h1>
      <h1>Data value is: {data}</h1>

      <button onClick={update}>Update Counter</button>

      <button
        onClick={() => {
          setData(data - 5);
        }}
      >
        Update Data
      </button>
    </div>
  );
}
