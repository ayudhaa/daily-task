import { useState,useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";
import Progress from "./components/Progress";
import useLocalStorage from "./hooks/useLocalStorage";
import Notiflix from "notiflix";
import Footer from "./components/Footer";

function App(){

const [tasks,setTasks] = useLocalStorage("tasks",[]);
const [filter,setFilter] = useState("all");
const [dark,setDark] = useState(false);

useEffect(()=>{

document.documentElement.classList.toggle("dark",dark);

},[dark]);

const addTask=(task)=>{

setTasks([task,...tasks]);

};

const deleteTask=(id)=>{

setTasks(tasks.filter(t=>t.id!==id));

};

const toggleTask=(id)=>{

setTasks(tasks.map(t=>
t.id===id ? {...t,done:!t.done}:t
));

};

const deleteAll=()=>{

if(tasks.length === 0){

Notiflix.Notify.failure("Tidak ada task");

return;

}

Notiflix.Confirm.show(
"Hapus semua task",
"Semua task akan dihapus",
"Ya",
"Batal",
()=>{
setTasks([]);
Notiflix.Notify.success("Semua task berhasil dihapus");
}
);

};

const filtered = tasks.filter(t=>{

if(filter==="done") return t.done;
if(filter==="todo") return !t.done;

return true;

});

return(

<div
className="
min-h-screen
bg-gray-100
dark:bg-gray-900
flex
justify-center
items-start
px-4
py-6
"
>

<div
className="
w-full
max-w-md
sm:max-w-lg
md:max-w-xl
lg:max-w-2xl
bg-white
dark:bg-gray-800
shadow-xl
rounded-xl
p-5
pb-6
text-gray-800
dark:text-white
"
>

{/* HEADER */}

<div className="flex justify-between items-center">

<h1 className="text-xl font-bold">
Daily Task Tracker
</h1>

<button
onClick={()=>setDark(!dark)}
className="
text-sm
px-3
py-1
rounded
bg-gray-200
dark:bg-gray-700
"
>

{dark ? "☀️" : "🌙"}

</button>

</div>

{/* FORM */}

<TaskForm addTask={addTask}/>

{/* FILTER */}

<Filter filter={filter} setFilter={setFilter}/>

{/* PROGRESS */}

<Progress tasks={tasks}/>

{/* BUTTON DELETE ALL */}

{tasks.length > 3 && (

<button
onClick={deleteAll}
className="
mt-3
w-full
py-2
rounded
bg-red-500
hover:bg-red-600
text-white
"
>

Hapus Semua Task

</button>

)}

{/* TASK LIST */}

<TaskList
tasks={filtered}
setTasks={setTasks}
deleteTask={deleteTask}
toggleTask={toggleTask}
/>

<Footer/>
</div>

</div>

);

}

export default App;