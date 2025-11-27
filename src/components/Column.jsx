import React from "react";
import Card from "./Card";
import AddTaskModal from "./AddTaskModal";

const Column = ({ title, tasks, onDelete, bgColor }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-4 min-h-[400px] flex flex-col w-full">
      <div className={`${bgColor} h-10 rounded-t-lg mb-4 `}>
      <div className="flex items-center justify-between p-2">
        <h3 className="text-white font-semibold text-lg">{title}</h3>
        <span className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm">
          {tasks.length}
        </span>
        </div>

      </div>
      <div className="flex-1 overflow-y-auto">
        {tasks.length === 0 ? (
          <div className="text-gray-500 text-center py-8">No tasks</div>
        ) : (
          tasks.map(task => <Card key={task.id} task={task} onDelete={onDelete} />)
        )}
      </div>
      
    </div>
  );
};

export default Column;
