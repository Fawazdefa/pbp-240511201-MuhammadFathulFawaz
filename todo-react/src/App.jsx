
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // Simpan data ke localStorage setiap kali todos berubah
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Tambah tugas
  const tambah = (teks) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        teks,
        selesai: false,
      },
    ]);
  };

  // Hapus tugas
  const hapus = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Tandai tugas selesai atau belum selesai
  const toggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, selesai: !todo.selesai }
          : todo
      )
    );
  };

  return (
    <div className="app">
      <h1>📝 To-Do List React</h1>
      <p className="subtitle">Kelola aktivitas harianmu dengan mudah.</p>

      <TodoForm onTambah={tambah} />

      <TodoStats todos={todos} />

      <TodoList
        todos={todos}
        onHapus={hapus}
        onToggle={toggle}
      />
    </div>
  );
}
