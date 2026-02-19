import img from "../assets/no-projects.png";
import Button from "../button/Button";
const NoProject = ( {value}) => {
    function NoProjectButton(){
        value("AddProject");
        
    }

    return ( 
        <div className="mt-24 text-center w-2/3 ">
        <img src={img} className="w-16 h-16 object-contain mx-auto "/>
        <h1 className="text-stone-500 my-4 text-xl frot-bold "> No project Selected</h1>
        <p className="text-stone-500 mb-4">Select a project OR get Start With New Project</p>

        <div className="mt-8">
            <Button onClick={NoProjectButton}>Create new project</Button>
        </div>
        
    
        </div>
        
     );
}
 
export default NoProject;