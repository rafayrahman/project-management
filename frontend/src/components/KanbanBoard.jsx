import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";

const columns = ["backlog", "in-progress", "review", "done"];
const columnColors = {
  backlog: "bg-gray-100 text-gray-700",
  "in-progress": "bg-blue-50 text-blue-700",
  review: "bg-yellow-50 text-yellow-700",
  done: "bg-green-50 text-green-700",
};

const statusLabels = {
  backlog: "Backlog",
  "in-progress": "In Progress",
  review: "Review",
  done: "Done",
};

const KanbanBoard = ({ tasks, onTaskEdit, onTaskDelete, onStatusChange, canManage }) => {
  const tasksByStatus = (status) => tasks.filter((t) => t.status === status);

  const handleDragEnd = (result) => {
    if (!result.destination) return; // dropped outside
    const taskId = Number(result.draggableId);
    const newStatus = result.destination.droppableId;
    if (onStatusChange) onStatusChange(taskId, newStatus);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        {columns.map((col) => (
          <Droppable key={col} droppableId={col}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`rounded-xl p-4 min-h-[300px] transition-all ${
                  snapshot.isDraggingOver ? "bg-yellow-100" : columnColors[col]
                }`}
              >
                {/* Column Header */}
                <h3 className="text-center font-bold mb-2 px-2 py-1 rounded bg-white shadow-sm">
                  {statusLabels[col]}
                </h3>

                {/* Column tasks*/}
                <div className="space-y-3 mt-2">
                  {tasksByStatus(col).length === 0 ? (
                    <p className="text-center text-gray-400 text-sm">No tasks</p>
                  ) : (
                    tasksByStatus(col).map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`${snapshot.isDragging ? "shadow-lg" : ""}`}
                          >
                            <TaskCard
                              task={task}
                              onEdit={onTaskEdit}
                              onDelete={onTaskDelete}
                              canManage={canManage}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))
                  )}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
