import { useState } from "react";

export default function TodoItem({ todo, groups, setGroups, activeGroup }) {
  if (!activeGroup) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const deleteTodo = () => {
    const updatedGroups = groups.map(g => {
      if (g.id === activeGroup.id) {
        return { ...g, todos: g.todos.filter(t => t.id !== todo.id) };
      }
      return g;
    });
    setGroups(updatedGroups);
  };

  const saveEdit = () => {
    const updatedGroups = groups.map(g => {
      if (g.id === activeGroup.id) {
        return {
          ...g,
          todos: g.todos.map(t => t.id === todo.id ? { ...t, text: editText } : t)
        };
      }
      return g;
    });
    setGroups(updatedGroups);
    setIsEditing(false);
  };

  return (
    <div className="flex gap-6 mt-5 items-center justify-between">
      {isEditing ? (
        <input
          value={editText}
          onChange={e => setEditText(e.target.value)}
          className="border px-2 py-1 rounded flex-1"
        />
      ) : (
        <span className="bg-gray-500">{todo.done ? "[X]" : "[ ]"} {todo.text}</span>
      )}

      <div>
        {isEditing ? (
          <button
            className="px-1 py-0 bg-green-400 mr-1 rounded text-[13px]"
            onClick={saveEdit}
          >
            Save
          </button>
        ) : (
          <button
            className="px-1 py-0 bg-yellow-400 mr-1 rounded text-[13px]"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        )}
        <button
          className="px-1 py-0 bg-red-500 rounded text-[13px]"
          onClick={deleteTodo}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
