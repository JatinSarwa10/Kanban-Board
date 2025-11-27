import React from "react";
import { Trash2 } from "lucide-react";

const statusColors = {
  todo: 'bg-orange-500',
  'in-progress': 'bg-green-500',
  completed: 'bg-blue-500'
};

const Card = ({ task, onDelete }) => {
  return (
    <div className="bg-white border rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-shadow">
      
      {/* Top small divider */}
      <div className={`${statusColors[task.status]} h-1 w-full  rounded-t-sm mb-3 mt-0`}></div>
      
      {/* Title + delete button */}
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-gray-800 flex-1">{task.title}</h4>
        <button
          onClick={() => onDelete(task.id)}
          className="text-red-500 hover:text-red-700 hover:bg-red-100 p-1 rounded transition-colors"
          aria-label="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
      
      {/* Description */}
      {task.description && (
        <p className="text-gray-600 text-sm">{task.description}</p>
      )}
    </div>
  );
};

export default Card;
