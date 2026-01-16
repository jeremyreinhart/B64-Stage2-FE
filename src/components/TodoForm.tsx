import { useState } from "react";
import { useTodo } from "../hooks/useTodo";

export const TodoForm = () => {
  const [text, setText] = useState("");
  const { createTodo, loading } = useTodo();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    createTodo(text);
    setText("");
  };
  return (
    <form className="flex gap-4" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add new task..."
        disabled={loading}
        className="border"
      />
      <button type="submit" disabled={loading} className="rounded w-25">
        Add
      </button>
    </form>
  );
};
