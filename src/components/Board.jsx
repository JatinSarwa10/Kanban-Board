import React, { useState } from "react";
import Column from "./Column";
import AddTaskModal from "./AddTaskModal";
import { Plus } from "lucide-react";

const Board = () => {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddTask = (newTask) => setTasks([...tasks, newTask]);
  const handleDeleteTask = (taskId) => setTasks(tasks.filter(task => task.id !== taskId));
  const getTasks = (status) => tasks.filter(task => task.status === status);

  const columns = [
    { title: "To Do", status: "todo", bgColor: "bg-orange-500" },
    { title: "In Progress", status: "in-progress", bgColor: "bg-green-500" },
    { title: "Completed", status: "completed", bgColor: "bg-blue-500" }
  ];

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Kanban Board</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium"
          >
            <Plus size={20} /> Add Task
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map(column => (
            <Column
              key={column.status}
              title={column.title}
              status={column.status}
              tasks={getTasks(column.status)}
              onDelete={handleDeleteTask}
              bgColor={column.bgColor}
            />
          ))}
        </div>
      </div>

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddTask={handleAddTask}
      />
    </div>
  );
};

export default Board;
