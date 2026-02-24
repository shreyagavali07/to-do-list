
import React from "react";
import TodoItem from "./TodoItem";
import {
  DragDropContext,
  Droppable,
  Draggable
} from "@hello-pangea/dnd";

function TodoList({ tasks, deleteTask, editTask, reorderTasks }) {

  const handleDragEnd = (result) => {

    if (!result.destination) return;

    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(result.source.index, 1);

    items.splice(result.destination.index, 0, reorderedItem);

    reorderTasks(items);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>

      <Droppable droppableId="tasks">

        {(provided) => (
          <div {...provided.droppableProps} ref={provided.innerRef}>

            {tasks.map((task, index) => (

              <Draggable
                key={task.id}
                draggableId={task.id.toString()}
                index={index}
              >

                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >

                    <TodoItem
                      task={task}
                      deleteTask={deleteTask}
                      editTask={editTask}
                    />

                  </div>
                )}

              </Draggable>

            ))}

            {provided.placeholder}

          </div>
        )}

      </Droppable>

    </DragDropContext>
  );
}

export default TodoList;