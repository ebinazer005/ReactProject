import Input from "./input";
import { useRef,useState} from "react";

const NewProject = ({ value ,onAdd ,projectTitle}) => {


    const [error,setError] = useState('')
    // const [title,setTitle]=useState(null);
    
    let style="w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600";

    const ValueTitle =useRef();
    const ValueDescription =useRef();
    const ValueDueDate=useRef();

     var Errormessage;

    function GetTheData(){
        const EnterdTitle=ValueTitle.current.value;
        const EnterdDescription =ValueDescription.current.value;
        const EnterdDueDate = ValueDueDate.current.value;

        
        const titles = projectTitle.map(prev => prev.Title);
        
        
        if(!EnterdTitle || !EnterdDescription || !EnterdDueDate ){
            setError ("must fill all form");
                setTimeout(()=>{
                        setError (" ");
                },1000);
                
             
        }
        else if(projectTitle.some(prev => prev.Title === EnterdTitle)){
                setError ("title should not be uniqe");
                setTimeout(()=>{
                        setError (" ");
                },1000);
        }

        
        else{
            onAdd({
            Title:EnterdTitle,
            Description:EnterdDescription,
            DueDate:EnterdDueDate
        })
    }
}


function CancelButton(){
        value(" ");
}

   
    return ( 
       
    
    <div className="w-[35rem] mt-16 ">
        <menu className="flex items-center justify-end gap-4 my-4" >

            <li><button className="text-stone-800 hover:text-stone-950" onClick={CancelButton}>Cancle</button></li>
            <li><button className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950" onClick={GetTheData}>Save</button></li>
        </menu>
        
        <div>
            <p className="text-red-700 text-pretty text-xl">{error}</p>
           
        <Input lable="Title" type="text" Style={style} ref={ValueTitle} />
        <Input lable="Description" textarea Style={style} ref ={ValueDescription} />   
        <Input lable="Due Date" type="Date" Style={style} ref={ValueDueDate} />  

        </div>
        
    </div> );
     
}
 
export default NewProject;