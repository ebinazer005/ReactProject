import { Link ,useNavigate } from "react-router-dom";
const Home = ()=>{

    const navigate = useNavigate();
    
    const navigator =()=> {
            navigate('/product')
    }

return(
    <>
    
    <h1>home</h1>

    <button onClick={ navigator}>product page</button>
    </>
)


}

export default Home;