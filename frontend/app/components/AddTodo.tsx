"use client";

import { useState } from "react";

export default function AddTodo({ onAdd }: any) {
  const [title, setTitle] = useState("");

  return (
    <div className="flex gap-2 mb-6">
      <input
        className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter Todo"
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        onClick={() => {
          onAdd(title);
          setTitle("");
        }}
      >
        Add
      </button>
    </div>
  );
}