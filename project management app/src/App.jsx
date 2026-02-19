import SideBar from "./component/SideBar/SideBar";
import NewProject from "./component/newProject/newproject";
import NoProject from "./component/noproject/NoProject";
import AddProject from "./component/addproject/AddProject";
import { useState } from "react";


function App() {

 const [click, setClick] = useState(" ");
  const [data, setData] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentPage, setCurrentPage] = useState('');
  

  function handeData(newproject) {
    setData((preArr) => [...preArr, newproject]);
    setClick(" "); 
  }

   
  function getClickData(project,items) {
    // setSelectedProject(project); 
    setClick("projectAdding");
    setCurrentPage (project);
    setSelectedProject(items); 
    
    
  }

 function OnDelete(deleteTitle) {
    setData((prevData) => prevData.filter(project => project.Title !== deleteTitle));

    if(selectedProject && selectedProject.Title === deleteTitle){
      setSelectedProject(null);
      setClick("")
    }
  }


  

  return (
    <main className="h-screen my-8 flex gap-8">
      <SideBar value={setClick} datas={data} OnClickFunction={getClickData} />

      {click === "AddProject" ? (
        <NewProject value={setClick} onAdd={handeData} projectTitle={data}  />) : click === "projectAdding" && selectedProject ? (<AddProject  ProjectData={[selectedProject]}  deleteButton={OnDelete}/>) 
        : (<NoProject value={setClick} />
      )}
    </main>
  );

}

export default App;
