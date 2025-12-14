import Sidebar from "./components/Sidebar";
import TodoList from "./components/TodoList";
import { useState } from "react";

export default function App() {
  const [groups, setGroups] = useState([
    { id: 1, title: "Work", todos: [{ id: 1, text: "Finish homework", done: false }] },
    { id: 2, title: "Personal", todos: [] },
    { id: 3, title: "AnB School", todos: [] },
  ]);

  const [activeGroupId, setActiveGroupId] = useState(1);

  const activeGroup = groups.find(g => g.id === activeGroupId);

  return (
    <div className="flex min-h-screen gap-30">
      <Sidebar
        groups={groups}
        activeGroupId={activeGroupId}
        setActiveGroupId={setActiveGroupId}
        setGroups={setGroups}
      />
      <TodoList
        activeGroup={activeGroup}
        groups={groups}
        setGroups={setGroups}
      />
    </div>
  );
}
