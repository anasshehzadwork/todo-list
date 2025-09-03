"use client";
import { useState, useEffect } from "react";
import { CheckCircle, Circle, Pencil, Trash2 } from "lucide-react";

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
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500">
      {/* Header */}
      <header className="py-8 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
          Anas Todo List
        </h1>
        <p className="mt-2 text-lg opacity-90">
          Stay organized, stay productive 🚀
        </p>
      </header>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6 flex flex-col md:flex-row gap-4 max-w-4xl mx-auto w-full"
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
      <main className="flex-grow mt-10 max-w-4xl mx-auto px-4 w-full">
        {tasks.length === 0 ? (
          <div className="text-center text-white mt-12">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076507.png"
              alt="No tasks"
              className="w-40 mx-auto opacity-90"
            />
            <h2 className="text-2xl font-semibold mt-4">
              No tasks yet — add your first one!
            </h2>
          </div>
        ) : (
          <ul className="space-y-4">
            {tasks.map((t) => (
              <li
                key={t.id}
                className="flex justify-between items-center bg-white/90 backdrop-blur-md p-5 rounded-xl shadow-lg hover:shadow-2xl transition"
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
                    className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-lg transition"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black/50 text-white py-4 mt-10 text-center">
        <p>
          Built with ❤️ by <span className="font-semibold">Anas</span>
        </p>
        <p className="text-sm opacity-75">
          <a
            href="https://github.com/anasshehzadwork/todo-list"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-indigo-300"
          >
            View on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}
