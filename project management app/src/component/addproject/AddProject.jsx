import Input from '../newProject/input';
import { useState, useRef } from 'react';
import TaskList from './TaskList/TaskList';

const AddProject = ({ ProjectData, deleteButton }) => {

    console.log(ProjectData);

    const input = useRef();
    
    let [list, setList] = useState([]);
    let [error,setError] = useState();
    const [style,setStyle]=useState(false);

    function ShowTasks() {
        
       
            setStyle(true);
        

        if (!input.current.value == ' ') {
            setList(preList => [...preList, input.current.value]);
            setError(" ");
        }
        else {
            setError("enter some thing");
        }
    }
    
return (
        <div className="mt-24">
            {ProjectData.map((item, index) =>
            (
                <>
                    <div key={index} className="mb-4 p-4 gap-9  ">
                        <div className="mb-2">
                            <h1 className="uppercase md:text-xl text-stone-900 font-semibold">{item.Title}</h1>
                        </div>

                        <div className="flex justify-between items-center mb-3">
                            <p className="text-stone-600 text-sm">{item.DueDate}</p>
                            <button className="hover:bg-stone-200 px-3 py-1 rounded-lg text-sm font-sans transition-colors" onClick={() => deleteButton(item.Title)}>Delete</button>
                        </div>

                        <p className="text-stone-700">{item.Description}</p>
                    </div>
                </>
            ))}

            <hr className="w-full h-px my-16 bg-gray-200 border-0 dark:bg-gray-700" />

            <div>
                <h1 className="uppercase md:text-xl text-stone-900 text-xl font-semibold mb-2" >Tasks</h1>
                <p>{error}</p>

                    <div className="flex items-center gap-4 mb-4">
                        <input className="flex-1 p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600" ref={input} />
                        <button className='px-4 py-1 rounded bg-stone-800 text-white hover:bg-stone-900' onClick={() => ShowTasks()}>Add Task</button>
                    </div>
            </div>
            
            <TaskList ButtonForTaskList={list} setButtonForTaskList={setList} style={style} />
        </div>


    );
}

export default AddProject;