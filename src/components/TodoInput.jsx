import { useState } from "react";

export default function TodoInput({ groups, setGroups, activeGroup }) {
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input || !activeGroup) return;
    const updatedGroups = groups.map((g) => {
      if (g.id === activeGroup.id) {
        return {
          ...g,
          todos: [...g.todos, { id: Date.now(), text: input, done: false }],
        };
      }
      return g;
    });

    setGroups(updatedGroups);
    setInput("");
  };

  return (
    <div className="flex gap-2 mt-5">
      <input
        className="flex-1 px-3 py-2 border border-gray-300 rounded"
        placeholder="New todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        className="p-2 bg-green-500 rounded-[5px] cursor-pointer"
        onClick={addTodo}
      >
        Add
      </button>
    </div>
  );
}
