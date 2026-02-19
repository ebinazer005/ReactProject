import { forwardRef,useImperativeHandle,useRef} from "react";
const Diaolog = forwardRef(({time,result}, ref) => {

    const dialog =useRef();
    useImperativeHandle(ref,()=>{
        return{
            open(){
                    dialog.current.showModal();
            }
        }
    })
    return ( <>
    <dialog ref={dialog} className="result-modal" open>
        
        <h1> you {result}</h1>
        <p>the targer time was <strong>{time}</strong> seconds.</p>
         <p>you stopped the timer with <strong>x second left .</strong></p>
         <form method="dialog">
            <button>Close</button>
         </form>
         
    </dialog> 
        
    </> );
});
 
export default Diaolog;