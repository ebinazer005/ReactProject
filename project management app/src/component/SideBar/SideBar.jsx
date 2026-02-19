import Button from '../button/Button';
import { useState } from 'react';
const SideBar = ({value ,datas,OnClickFunction}) => {


  function addButttonFunction(){
      value("AddProject");
      
  }

  function TaskMenu(item){
    OnClickFunction("projectAdding",item)
    
    
  }




 return ( <>
  <div className="w-1/3 ">

 <div className="basis-1/3 px-8 py-16  bg-stone-900 text-stone-50 md:w-72 rounded-r-xl h-screen mt-4 ">
    <h1 className="uppercase md:text-xl text-stone-200  mb-8">Your Project</h1>
    <Button onClick={addButttonFunction} > + Add Project </Button> 

    {datas.map((items,index)=>(
      <p className='md:text-xl text-stone-200 hover:bg-stone-800 p-2 rounded-lg' key={index}  onClick={()=>{TaskMenu(items)}}> {items.Title}</p>
      
    ))}  
    
    
 
    
  </div>

  
   
  
</div>
        
    </> );
}
 
export default SideBar;