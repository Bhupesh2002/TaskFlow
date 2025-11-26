import React from "react";

const TaskCard = ({ task }) => {
  return (
    <div className="col-md-4 mb-3">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">{task.title}</h5>
          <p className="card-text">{task.description}</p>
          <span
            className={`badge ${
              task.status === "completed" ? "bg-success" : "bg-warning"
            }`}>
            {task.status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
