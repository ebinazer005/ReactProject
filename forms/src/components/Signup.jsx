import { useState } from "react";
import InputComponent from './input';
export default function Signup() {

const [password,setPassword] = useState(false);

  const handleSubmit =(event)=>{
      event.preventDefault();

        const data = new FormData(event.target);
        const fe= Object.fromEntries(data.entries());
         fe.acquisition = data.getAll('acquisition');
        console.log(fe);
        if(fe.password != fe['confirm-password']){
          setPassword(true);
        }
         else if(fe.password == fe['confirm-password']){
          setPassword(false);
        }

        
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Welcome on board!</h2>
      <p>We just need a little bit of data from you to get you started 🚀</p>
      
      <InputComponent id="email" type="email" name="email" htmlFor="email">Email</InputComponent>
      <div className="control-row">
        <div className="control">
        <InputComponent id="password" type="password" name="password" htmlFor="password">Password</InputComponent>
        </div>
        <div className="control">
          <InputComponent id="confirm-password" type="password" name="confirm-password" htmlFor="confirm-password">Confirm Password</InputComponent>
        <div>{password ? <p>password dose't match</p> : ''}</div>
        </div>
      </div>
      <hr />
      <div className="control-row">
        <div className="control">
          <InputComponent id="first-name" type="text" name="first-name" htmlFor="first-name">First Name</InputComponent>
        </div>
        <div className="control">
          <InputComponent id="last-name" type="text" name="last-name" htmlFor="last-name">Last Name</InputComponent>
        </div>
      </div>

      <div className="control">
        <label htmlFor="phone">What best describes your role?</label>
        <select id="role" name="role">
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="employee">Employee</option>
          <option value="founder">Founder</option>
          <option value="other">Other</option>
        </select>
      </div>

      <fieldset>
        <legend>How did you find us?</legend>
        <div className="control">
          <input
            type="checkbox"
            id="google"
            name="acquisition"
            value="google"
          />
          <label htmlFor="google">Google</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="friend"
            name="acquisition"
            value="friend"
          />
          <label htmlFor="friend">Referred by friend</label>
        </div>

        <div className="control">
          <input type="checkbox" id="other" name="acquisition" value="other" />
          <label htmlFor="other">Other</label>
        </div>
      </fieldset>

      <div className="control">
        <label htmlFor="terms-and-conditions">
          <input type="checkbox" id="terms-and-conditions" name="terms" />I
          agree to the terms and conditions
        </label>
      </div>

      <p className="form-actions">
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button type="submit" className="button">
          Sign up
        </button>
      </p>
    </form>
  );
}