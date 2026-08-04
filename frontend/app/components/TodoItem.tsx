export default function TodoItem({ todo, onDelete, onToggle }: any) {
  return (
    <div className="flex items-center justify-between bg-white shadow rounded-lg p-4 mb-3">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />

        <span
          className={
            todo.completed
              ? "line-through text-gray-400"
              : "text-black"
          }
        >
          {todo.title}
        </span>
      </div>

      <button
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        onClick={() => onDelete(todo.id)}
      >
        Delete
      </button>
    </div>
  );
}