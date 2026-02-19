import { useState } from "react";
const TaskList = ({ ButtonForTaskList ,setButtonForTaskList,style}) => {

  
    
    function ClearButton(value){
        setButtonForTaskList((preList) =>preList.filter(title => title !== value))
       
    }
     
    return (<div className={style ? "items-center p-4 bg-white shadow-md rounded-md border border-gray-200" : ""} >

        
        {ButtonForTaskList.map((value, index) => (<>
        <div >
                 <div key={index} className="flex justify-between m-4 te">
                <p className="text-stone-500 text-pretty text-sm">{value}</p>
                <button className="hover:bg-stone-200 px-3 py-1 rounded-lg text-sm font-sans transition-colors" onClick={()=>ClearButton(value)}>clear</button>
            </div>
        </div>
           
            
        </>
        ))}

    </div>);
}

export default TaskList;