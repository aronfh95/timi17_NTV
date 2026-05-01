/* interface CounterProps {
  count: Number;
  onIncrement: () => void;
}

function Counter({ count, onIncrement }: CounterProps) {
  return (
    <>
      <p className="count">{count}</p>
      <button onClick={onIncrement}>Increment</button>
    </>
  );
}
*/

import { useState } from "react";

interface CounterProps {
  title: string;
  initialValue: number;
}

function Counter({ title, initialValue }: CounterProps) {
  const [count, setCount] = useState(initialValue);

  function handleIncrement() {
    setCount(count + 1);
  }

  function handleDecrement() {
    setCount(count - 1);
  }

  return (
    <div>
      <h1>{title}</h1>
      <h2>{count}</h2>
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
    </div>
  );
}

export default Counter;
