import { useState,useRef} from "react";
import Diaolog from './daiolog.jsx';

const Card = (props) => {

    const [timer, setTime] = useState(false);
    const [timerExpire, settimerExpire] = useState(false);
    

    let reff=useRef();
    let dialog =useRef();


     const msRef = useRef(0);

function Start(){
    reff.current=setTimeout(()=>{
       
         settimerExpire(true);
         
         setTime(false);
        dialog.current.open();
    },props.time*1000)
    setTime(true);
    settimerExpire(false);

   

}



function Stop(){
     clearTimeout(reff.current);
    
        setTime(false);
        settimerExpire(true);
       
}



   


    return (<>

       
            {timerExpire ? <Diaolog ref={dialog} time= {props.time} result="lost"/> : ''}

        

        
        
        <section>
            <h2>{props.heading}</h2>
            <p className="challenge-time">{props.time} {props.time  > 1 ? 'SECONDS' : 'SECOND' } </p>
            <button onClick={timer ? Stop : Start }>{timer ? 'Stop' : 'Start' } {props.bnt }</button>
            
            <p className={timer ? "active" : '' }> {timer ? 'time loding.....' : 'timer inactive'}  </p>

        </section>
        
        
        
        
    </>);
}

export default Card;