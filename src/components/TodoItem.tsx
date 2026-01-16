import { useState } from "react";
import { useTodo } from "../hooks/useTodo";
import type { Todo } from "../types/todo";

export const TodoItem = ({ todo }: { todo: Todo }) => {
  const { updateTodo, deleteTodo, toggleComplete, loading } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleUpdate = () => {
    updateTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center gap-5 mt-5 border-b justify-end">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />
      {isEditing ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border rounded"
            disabled={loading}
          />
          <button
            className="rounder w-25"
            onClick={handleUpdate}
            disabled={loading}
          >
            Update
          </button>
        </>
      ) : (
        <>
          <span
            style={{ textDecoration: todo.completed ? "line-through" : "none" }}
          >
            {todo.text}
          </span>
          <button
            className="rounder w-25"
            onClick={() => setIsEditing(true)}
            disabled={loading}
          >
            Edit
          </button>
        </>
      )}
      <button
        className="rounder w-25 flex"
        onClick={() => deleteTodo(todo.id)}
        disabled={loading}
      >
        Delete
      </button>
    </div>
  );
};
