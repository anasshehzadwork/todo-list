"use client";
import { useState, useEffect } from "react";
import { CheckCircle, Circle, Pencil, Trash2 } from "lucide-react"; // icons

export default function Home() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Handle Add or Edit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editId ? { ...task, title, desc } : task
        )
      );
      setEditId(null);
    } else {
      setTasks([
        ...tasks,
        { id: Date.now(), title, desc, completed: false },
      ]);
    }

    setTitle("");
    setDesc("");
  };

  // Delete Task
  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Edit Task
  const handleEdit = (id) => {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      setTitle(task.title);
      setDesc(task.desc);
      setEditId(id);
    }
  };

  // Toggle Complete
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <h1 className="text-white text-4xl md:text-6xl font-extrabold text-center drop-shadow-lg mb-8">
        Anas Todo List
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-6 flex flex-col md:flex-row gap-4 max-w-3xl mx-auto"
      >
        <input
          type="text"
          className="flex-1 text-lg border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
          placeholder="Task Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          className="flex-1 text-lg border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
          placeholder="Task Description..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-6 py-2 rounded-lg font-semibold shadow-md">
          {editId !== null ? "Update" : "Add"}
        </button>
      </form>

      {/* Task List */}
      <div className="mt-8 max-w-3xl mx-auto">
        {tasks.length === 0 ? (
          <h2 className="text-white text-center text-2xl font-semibold">
            No tasks available 🚀
          </h2>
        ) : (
          <ul className="space-y-4">
            {tasks.map((t) => (
              <li
                key={t.id}
                className="flex justify-between items-center bg-white p-5 rounded-xl shadow-lg hover:shadow-2xl transition"
              >
                <div
                  className={`flex-1 cursor-pointer ${
                    t.completed ? "line-through text-gray-500" : ""
                  }`}
                  onClick={() => toggleComplete(t.id)}
                >
                  <h5 className="font-bold text-xl flex items-center gap-2">
                    {t.completed ? (
                      <CheckCircle className="text-green-500" />
                    ) : (
                      <Circle className="text-gray-400" />
                    )}
                    {t.title}
                  </h5>
                  <p className="text-gray-600">{t.desc}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(t.id)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-lg"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
