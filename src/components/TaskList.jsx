import { DragDropContext, Droppable, Draggable }
from "@hello-pangea/dnd";

function TaskList({tasks,setTasks,deleteTask,toggleTask}){

const dragEnd=(result)=>{

if(!result.destination) return;

const items=[...tasks];

const [reordered]=items.splice(result.source.index,1);

items.splice(result.destination.index,0,reordered);

setTasks(items);

};

return(

<DragDropContext onDragEnd={dragEnd}>

<Droppable droppableId="tasks">

{(provided)=>(

<div
ref={provided.innerRef}
{...provided.droppableProps}

className="
mt-3
max-h-[320px]
overflow-y-auto
pr-1
"
>

{tasks.map((task,index)=>(

<Draggable
key={task.id}
draggableId={task.id.toString()}
index={index}
>

{(provided)=>(

<div
ref={provided.innerRef}
{...provided.draggableProps}
{...provided.dragHandleProps}

className="
flex justify-between items-center
p-3 border rounded mt-2
bg-white dark:bg-gray-700
text-gray-800 dark:text-white
"
>

<div className="flex gap-2 items-center">

<input
type="checkbox"
checked={task.done}
onChange={()=>toggleTask(task.id)}
/>

<span className={task.done ? "line-through" : ""}>
{task.title}
</span>

</div>

<button
onClick={()=>deleteTask(task.id)}
className="text-red-500 text-sm"
>
Hapus
</button>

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

export default TaskList;