import '../index.css';

import { useState } from 'react';
const TestInput = () => {
   const[values,updateValue]=useState({
        ebi:'ebi',
        car:5000000,
        nancy:'nancy',
        bike:100000

    });

    function update(name,data){
        updateValue((preValue)=>{
            return{
                ...preValue,
                [name]:data
            }
        })
    }

     console.log(values.ebi);
     console.log(values.car);
     console.log(values.nancy);
     console.log(values.bike);

    return (<>
        <div id="user-input">
            <div className="input-group">
                <p>
                    <label>ebi</label>
                    <input type="text" value={values.ebi}  onChange={(e)=>update("ebi",e.target.value)}/>

                </p>
                <p>
                    <label>car</label>
                    <input type="number" value={values.car}  onChange={(e)=>update("car",e.target.value)}/>

                </p>
            </div>
            <div className="input-group">

                <p>
                    <label>nancy</label>
                    <input type="text" value={values.nancy} onChange={(e)=>update("nancy",e.target.value)}/>

                </p>
                <p>
                    <label>bike</label>
                    <input  type="number" value={values.bike} onChange={(e)=>update("bike",e.target.value)}/>

                </p>
            </div>
            
        </div>
    </>);
}

export default TestInput;