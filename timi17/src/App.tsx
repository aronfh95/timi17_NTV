import { useState } from "react";
import "./App.css";
import Counter from "./components/Counter";
import Greeting from "./components/Greeting";

function App() {
  /*  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }
*/
  return (
    /* <div>
      <h1>React components</h1>
      {<Greeting name="Aron" age={30} />
      <Greeting name="Nika" age={33} /> }

      <Counter count={count} onIncrement={handleIncrement} />
    </div> */

    <div>
      <Counter title="likes" initialValue={0} />
      <Counter title="Dislikes" initialValue={0} />
    </div>
  );
}

export default App;
