import { useState } from "react";
import ListTodo from "./components/ListTodo";
import Button from "./components/Button";
import "./App.css";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

const App = () => {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = () => {
    if (input === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: input,
        completed: false,
      },
    ]);

    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="container">
      <input
        className="input-task"
        type="text"
        value={input}
        placeholder="Enter a task ...."
        onChange={(e) => setInput(e.target.value)}
      />
      <Button eventOnClick={addTodo} />

      {todos.map((todo) => (
        <div className="list-todo" key={todo.id}>
          <ListTodo
            name={todo.text}
            todoStyle={todo.completed ? "todo-completed" : "todo-in-completed"}
          />
          <button className="button-todo" onClick={() => toggleTodo(todo.id)}>
            Done
          </button>
        </div>
      ))}
    </div>
  );
};

export default App;
