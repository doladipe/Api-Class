import React from "react";
import { useState } from "react";

// useState - Adds state to functional components
// useEffect - perfoms side effects (like lifecycle)
// useContext - Shares global state across component

// useState
// State is a built in object in React used to store data that determines how a component
// behaves or renders. When the state changes, the component
// re-renders automatically to reflect those changes. Think of state like a
// memory inside a component

// const [state, setState] = useState(initialValue)

const ReactHooks = () => {
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [name, setName] = useState("");

  return (
    <div className="">
      <h1 className="text-center text-3xl py-4">ReactHooks</h1>

      {/* useState  */}
      <div className="bg-gray-900 p-6 rounded-lg max-w-sm mx-auto mt-10 text-center">
        <h1 className="text-3xl font-bold mb-4">Use State</h1>
        <h1 className="text-3xl font-bold mb-4"> Count: {count} </h1>
        <button
          className="px-8 py-6 bg-indigo-600 hover:bg-indigo-700 rounded"
          onClick={() => setCount(count + 10)}
        >
          Add 1 to the state
        </button>
      </div>

      {/* Use state light/dark theme  */}
      <div
        className={
          darkMode
            ? "bg-gray-900 p-6 rounded-lg max-w-sm mx-auto mt-10 text-center"
            : "bg-white text-red-500 p-6 rounded-lg max-w-sm mx-auto mt-10 text-center"
        }
      >
        <h1 className="text-3xl font-bold mb-4">
          Theme: {darkMode ? "Dark Mode" : "Light Mode"}
        </h1>

        <button
          className="px-8 py-6 bg-indigo-600 hover:bg-indigo-700 rounded"
          onClick={() => setDarkMode(!darkMode)}
        >
          Change Theme
        </button>
      </div>

      {/* useState  */}
      <div className="bg-gray-900 p-6 rounded-lg max-w-sm mx-auto mt-10 text-center">
        <h1 className="text-2xl font-bold mb-4">
          {" "}
          Good Morning {name || "Guest"}
        </h1>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-800 p-3 rounded"
          type="text"
          placeholder="Enter your Name"
        />
      </div>
    </div>
  );
};

export default ReactHooks;
