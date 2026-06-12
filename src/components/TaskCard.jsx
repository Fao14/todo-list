function TaskCard({ task, status, onDelete }) {
  return (
    <div>
      <p>{task}</p>
      <p>{status}</p>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default TaskCard;