function Progress({tasks}){

const total = tasks.length;

const done = tasks.filter(t=>t.done).length;

const percent = total===0 ? 0 : Math.round((done/total)*100);

return(

<div className="mt-4">

<div className="flex justify-between text-sm
text-gray-700 dark:text-gray-200">

<span>Progress</span>
<span>{percent}%</span>

</div>

<div className="w-full bg-gray-200 h-3 rounded mt-1">

<div
className="bg-green-500 h-3 rounded"
style={{width:`${percent}%`}}
></div>

</div>

</div>

);

}

export default Progress;