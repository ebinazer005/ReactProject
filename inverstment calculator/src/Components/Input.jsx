import '../index.css';
import { useState } from 'react';
import InvestmentResult from './InverstmentResult';


const Input = () => {

  let switches=true;
  const [initialInvestments,setInitialInvestment] = useState({
    initialInvestment: 1000,
    annualInvestment: 10000,
    expectedReturn: 5,
    duration: 2


  });


  if(initialInvestments.duration <= 0){
    switches=false;
  }
  


  const handleInitialInvestment = (data, value) => {
    setInitialInvestment((preInitialInvestments) => {
      return {
        ...preInitialInvestments,
        [data]: Number(value)
      }
    });
  };

  // console.log(initialInvestments.duration)

  return (
    <>
      <div id="user-input">
        <div className="input-group">
          <p>
            <label>INITIAL INVESTMENT</label>
            <input type="number" value={initialInvestments.initialInvestment} onChange={(e) => handleInitialInvestment("initialInvestment", e.target.value)} />
          </p>
          <p>
            <label>ANNUAL INVESTMENT</label>
            <input type="number" value={initialInvestments.annualInvestment} onChange={(e) => handleInitialInvestment("annualInvestment", e.target.value)} />
          </p>

        </div>

        <div className="input-group">
          <p>
            <label>EXPECTED RETURN</label>
            <input type="number" value={initialInvestments.expectedReturn} onChange={(e) => handleInitialInvestment("expectedReturn", e.target.value)} />
          </p>
          <p>
            <label>DURATION</label>
            <input type="number" value={initialInvestments.duration} onChange={(e) => handleInitialInvestment("duration", e.target.value)} />
          </p>
        </div>
      </div>

      {!switches ? <p style={{fontSize: "0.7rem",  color: "#83e6c0" ,textAlign:"center"}}>enter the duration greater then 0 </p>:<InvestmentResult initialInvestment={initialInvestments.initialInvestment} annualInvestment={initialInvestments.annualInvestment} expectedReturn={initialInvestments.expectedReturn} duration={initialInvestments.duration}/> }
      
    </>
  );  
};

export default Input;
