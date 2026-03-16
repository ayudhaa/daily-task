import { useState } from "react";
import Notiflix from "notiflix";

function TaskForm({addTask}){

const [task,setTask]=useState("");

const submit=(e)=>{

e.preventDefault();

if(!task.trim()){

Notiflix.Notify.failure("Task tidak boleh kosong");

return;

}

addTask({
id:Date.now(),
title:task,
done:false
});

setTask("");

};

return(

<form onSubmit={submit} className="flex gap-2 mt-3">

<input
value={task}
onChange={(e)=>setTask(e.target.value)}
placeholder="Tambah task..."
className="flex-1 border p-2 rounded
bg-white dark:bg-gray-700
text-black dark:text-white"
/>

<button
className="px-4 rounded
bg-slate-800 text-white
dark:bg-slate-200 dark:text-black"
>
Tambah
</button>

</form>

);

}

export default TaskForm;