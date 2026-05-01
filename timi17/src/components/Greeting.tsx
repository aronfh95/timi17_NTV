interface GreetingProps {
  name: string;
  age: number;
}

function Greeting({ name, age }: GreetingProps) {
  return (
    <div>
      <p>Hallo {name}!</p>
      <p>
        {name} er {age} ára
      </p>
    </div>
  );
}

export default Greeting;
