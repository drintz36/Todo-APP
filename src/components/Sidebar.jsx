import { useState } from "react";

export default function Sidebar({ groups, setGroups, activeGroupId, setActiveGroupId }) {
  const [newGroup, setNewGroup] = useState("");

  return (
    <aside className="w-56 p-4 border-r border-gray-500 bg-amber-500">
      <h3 className="mb-4 font-bold">Groups</h3>

      {groups.map(g => (
        <div
          key={g.id}
          className={`ml-3 mb-2 cursor-pointer ${g.id === activeGroupId ? "font-bold bg-gray-500" : ""}`}
          onClick={() => setActiveGroupId(g.id)}
        >
          {g.title} 
          <span
            className="ml-5 text-red-600 cursor-pointer"
            onClick={e => {
              e.stopPropagation();
              setGroups(groups.filter(gr => gr.id !== g.id));
            }}
          >
            X
          </span>
        </div>
      ))}

      <div className="mt-4">
        <input
          type="text"
          placeholder="New group name"
          className="w-full px-2 py-1 border border-gray-300 rounded mb-2"
          value={newGroup}
          onChange={e => setNewGroup(e.target.value)}
        />
        <button
          className="w-full bg-black text-white py-1 rounded"
          onClick={() => {
            if (!newGroup) return;
            const id = Date.now(); 
            setGroups([...groups, { id, title: newGroup, todos: [] }]);
            setNewGroup("");
            setActiveGroupId(id);
          }}
        >
          + Add Group
        </button>
      </div>
    </aside>
  );
}
