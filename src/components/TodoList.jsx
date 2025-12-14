import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";

export default function TodoList({ activeGroup, groups, setGroups }) {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter todos based on searchTerm
  const filteredTodos = activeGroup
    ? activeGroup.todos.filter(todo =>
        todo.text.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <main className="flex-1 p-6">
      <h1 className="mb-4 text-xl font-bold text-center">Todo List</h1>
      <h2 className="mb-4 text-xl font-bold">
        {activeGroup ? activeGroup.title : "Select a group"}
      </h2>

      <div>
        <input
          className="flex-1 px-3 py-2 border border-gray-300 rounded"
          placeholder="Search Todos"
          value={searchTerm}                  // controlled input
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="mt-6">
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            groups={groups}
            setGroups={setGroups}
            activeGroup={activeGroup}
          />
        ))}
      </div>

      {activeGroup && (
        <TodoInput
          groups={groups}
          setGroups={setGroups}
          activeGroup={activeGroup}
        />
      )}
    </main>
  );
}
