var e=[{name:`Counter`,code:`import { useState } from "react";

function Counter({ label }) {
  const [count, setCount] = useState(0);

  return (
    <p>
      {label}: <strong>{count}</strong>{" "}
      <button onClick={() => setCount(count + 1)}>Add one</button>
    </p>
  );
}

// Each Counter keeps its own count.
export default function App() {
  return (
    <>
      <h1>My coffee log</h1>
      <Counter label="Espresso" />
      <Counter label="Mocha" />
    </>
  );
}
`},{name:`To-do list`,code:`import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn JSX", isDone: true },
    { id: 2, text: "Learn hooks", isDone: false },
  ]);
  const [text, setText] = useState("");

  const add = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, isDone: false }]);
    setText("");
  };

  const toggle = (id) =>
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task,
      ),
    );

  // Not a state: it can be counted from the tasks.
  const left = tasks.filter((task) => !task.isDone).length;

  return (
    <>
      <h1>Left to do: {left}</h1>
      <form onSubmit={add}>
        <input
          aria-label="New task"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />{" "}
        <button>Add</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.isDone}
                onChange={() => toggle(task.id)}
              />{" "}
              {task.isDone ? <s>{task.text}</s> : task.text}
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
`},{name:`Tic-tac-toe`,code:`import { useState } from "react";

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

const findWinner = (cells) => {
  const line = lines.find(
    ([a, b, c]) => cells[a] && cells[a] === cells[b] && cells[a] === cells[c],
  );
  return line && cells[line[0]];
};

export default function App() {
  const [cells, setCells] = useState(Array(9).fill(""));
  const winner = findWinner(cells);
  const player = cells.filter(Boolean).length % 2 === 0 ? "X" : "O";

  const play = (index) => {
    if (cells[index] || winner) return;
    // with() gives a new array, with one cell changed.
    setCells(cells.with(index, player));
  };

  return (
    <>
      <p>{winner ? \`Winner: \${winner}\` : \`Next player: \${player}\`}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 56px)" }}>
        {cells.map((cell, index) => (
          <button
            key={index}
            aria-label={\`Cell \${index + 1}\`}
            style={{ height: 56, fontSize: 24 }}
            onClick={() => play(index)}
          >
            {cell}
          </button>
        ))}
      </div>
      <p>
        <button onClick={() => setCells(Array(9).fill(""))}>New game</button>
      </p>
    </>
  );
}
`},{name:`Stopwatch`,code:`import { useEffect, useState } from "react";

export default function App() {
  const [tenths, setTenths] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => setTenths((value) => value + 1), 100);
    // React calls this before the next effect, and when App leaves the page.
    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <>
      <h1>{(tenths / 10).toFixed(1)} s</h1>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Start"}
      </button>{" "}
      <button onClick={() => setTenths(0)}>Reset</button>
    </>
  );
}
`},{name:`Load data`,code:`import { useEffect, useState } from "react";

const url = "https://jsonplaceholder.typicode.com/users?_limit=5";

export default function App() {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Cancels the request if App leaves the page before the answer.
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(\`Status \${response.status}\`);
        return response.json();
      })
      .then(setUsers)
      .catch((problem) => {
        if (problem.name !== "AbortError") setError(problem);
      });
    return () => controller.abort();
  }, []);

  if (error) return <p>It didn't work: {error.message}</p>;
  if (!users) return <p>Loading…</p>;
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name}, {user.address.city}
        </li>
      ))}
    </ul>
  );
}
`},{name:`Cart with a reducer`,code:`import { useReducer } from "react";

const prices = { Espresso: 2, Mocha: 4, Matcha: 5 };

// Every change to the cart is in one place.
function reducer(cart, action) {
  const quantity = cart[action.name] ?? 0;
  switch (action.type) {
    case "add":
      return { ...cart, [action.name]: quantity + 1 };
    case "remove":
      return { ...cart, [action.name]: Math.max(0, quantity - 1) };
    default:
      throw new Error(\`Unknown action: \${action.type}\`);
  }
}

export default function App() {
  const [cart, dispatch] = useReducer(reducer, { Espresso: 1 });
  const total = Object.entries(cart).reduce(
    (sum, [name, quantity]) => sum + prices[name] * quantity,
    0,
  );

  return (
    <>
      {Object.keys(prices).map((name) => (
        <p key={name}>
          <button
            aria-label={\`Remove: \${name}\`}
            onClick={() => dispatch({ type: "remove", name })}
          >
            −
          </button>{" "}
          {cart[name] ?? 0}{" "}
          <button
            aria-label={\`Add: \${name}\`}
            onClick={() => dispatch({ type: "add", name })}
          >
            +
          </button>{" "}
          {name}
        </p>
      ))}
      <h2>Total: {total} €</h2>
    </>
  );
}
`}],t=[{id:`first-component`,title:`A first component`,level:`Beginner`,goal:`App shows a title, and nothing else. Add a paragraph, with the text you like, below the title.`,hint:`A component returns one element. To return two, put them inside an empty pair of tags: <> before and </> after.`,starter:`export default function App() {
  return <h1>Hello, React!</h1>;
}
`},{id:`props`,title:`Pass a prop`,level:`Beginner`,goal:`Greeting always says hello to Ada. Make it use the prop name, so that the page greets Ada, then Linus.`,hint:`A component receives its props as one object: function Greeting({ name }). In JSX, curly braces show a value: {name}.`,starter:`function Greeting() {
  return <p>Hello, Ada!</p>;
}

export default function App() {
  return (
    <>
      <Greeting name="Ada" />
      <Greeting name="Linus" />
    </>
  );
}
`},{id:`list`,title:`Show a list`,level:`Beginner`,goal:`Show each drink in its own <li>, with its name. Give each one a key, so that React doesn't print a warning.`,hint:`map() turns each drink into an element: drinks.map((drink) => <li key={drink.id}>…</li>). Put it inside the <ul>, between curly braces.`,starter:`const drinks = [
  { id: 1, name: "Espresso" },
  { id: 2, name: "Mocha" },
  { id: 3, name: "Matcha" },
];

export default function App() {
  return <ul></ul>;
}
`},{id:`counter`,title:`Count the clicks`,level:`Beginner`,goal:`The button changes the variable count, but the page still shows 0. Use state, so that each click adds 1 on the page.`,hint:`React shows the component again when its state changes, not when a variable does. Write const [count, setCount] = useState(0), then call setCount(count + 1).`,starter:`import { useState } from "react";

export default function App() {
  let count = 0;

  return <button onClick={() => (count = count + 1)}>{count}</button>;
}
`},{id:`toggle`,title:`Show and hide`,level:`Beginner`,goal:`The paragraph is always there. Hide it at first. A click on the button shows it, and the next click hides it again.`,hint:`Keep true or false in the state, and change it with setIsOpen(!isOpen). In JSX, {isOpen && <p>…</p>} shows the paragraph only when isOpen is true.`,starter:`import { useState } from "react";

export default function App() {
  return (
    <>
      <button>Details</button>
      <p>Made with water and ground coffee.</p>
    </>
  );
}
`},{id:`input`,title:`Follow a text field`,level:`Beginner`,goal:`Show what the visitor types in the paragraph, in capital letters, at each key they press.`,hint:`Keep the text in the state. Give it to the field with value={text}, and change it with onChange={(event) => setText(event.target.value)}. toUpperCase() gives the capital letters.`,starter:`import { useState } from "react";

export default function App() {
  return (
    <>
      <input aria-label="Text" />
      <p></p>
    </>
  );
}
`},{id:`updater`,title:`Three updates at once`,level:`Intermediate`,goal:`One click should add 3, but it adds 1. Keep the three calls to setCount, and make each one count.`,hint:`During a click, count keeps the same value, so the three calls ask for the same number. Give setCount a function instead: it receives the latest value, and returns the next one.`,starter:`import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const addThree = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  return <button onClick={addThree}>{count}</button>;
}
`},{id:`form`,title:`Add to a list`,level:`Intermediate`,goal:`When the form is sent, add the text to the list and empty the field. The page must not reload.`,hint:`Put onSubmit on the form, and call event.preventDefault() first. Then set a new array, with the old tasks and the new one: setTasks([...tasks, text]). push() changes the same array, so React sees nothing new.`,starter:`import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState(["Learn JSX"]);
  const [text, setText] = useState("");

  return (
    <form>
      <input
        aria-label="Task"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button>Add</button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </form>
  );
}
`},{id:`shared-state`,title:`Only one panel open`,level:`Intermediate`,goal:`Each panel opens and closes on its own. Change the code so that opening a panel closes the other one.`,hint:`Two components that depend on each other share a state in their parent. Keep the number of the open panel in App, and give each Panel two props: isOpen, and a function to call on a click.`,starter:`import { useState } from "react";

function Panel({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  );
}

export default function App() {
  return (
    <>
      <Panel title="Props">What a parent gives.</Panel>
      <Panel title="State">What a component remembers.</Panel>
    </>
  );
}
`},{id:`timer`,title:`A timer that stops`,level:`Intermediate`,goal:`Show the seconds since the page opened: 0, then 1, then 2… Start the timer in an effect, and stop it when the component leaves the page.`,hint:`Call setInterval() inside useEffect(() => { … }, []), and add 1 with setSeconds((current) => current + 1). The function an effect returns is its cleanup: call clearInterval() there.`,starter:`import { useEffect, useState } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0);

  return <p>{seconds}</p>;
}
`},{id:`debounce`,title:`Write your own hook`,level:`Advanced`,goal:`The paragraph should follow the field only once the visitor stops typing for 300 ms. Complete the hook useDebounced: it returns the value it was given, but late.`,hint:`Keep the late value in a state. In an effect that depends on value and delay, start a setTimeout() that sets it, and return a cleanup that calls clearTimeout(): each new key then cancels the one before.`,starter:`import { useEffect, useState } from "react";

function useDebounced(value, delay) {
  return value;
}

export default function App() {
  const [text, setText] = useState("");
  const search = useDebounced(text, 300);

  return (
    <>
      <input
        aria-label="Search"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <p>{search}</p>
    </>
  );
}
`},{id:`context`,title:`Skip the props`,level:`Advanced`,goal:`Badge always shows the theme light. Make it read the theme of App, which the button changes, without adding a prop to Toolbar.`,hint:`App gives the value to everything inside: <ThemeContext value={theme}>…</ThemeContext>. Badge reads it with useContext(ThemeContext).`,starter:`import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function Badge() {
  return <strong>light</strong>;
}

function Toolbar() {
  return (
    <p>
      Theme: <Badge />
    </p>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");

  return (
    <>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Change
      </button>
      <Toolbar />
    </>
  );
}
`}];export{e as n,t};