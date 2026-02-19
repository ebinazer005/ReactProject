import { useState,useRef } from "react";
export default function Login() {

const emails =useRef()
const [value,setValue] = useState(
{
  email:'',
  password:''}
)

const [invalidEmail ,setInvalidEmail] = useState(false);

    function formpage(event){
      
    event.preventDefault();
    console.log(value);

    const emailvalidation = emails.current.value;
    const  constverification= emailvalidation.includes('@');
     if(!constverification){
        setInvalidEmail(true);
        return
     }
    }
   const getValues =(data,value)=>{
    setValue((prevalue) =>{
      return{
         ...prevalue,
         [data]:value
      }
     
      
    })
  }
  // const invalidEmail =value.email !== '' && !value.email.includes('@');
return (
  <form onSubmit={formpage}>
      <h2>Login</h2>
      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" onChange={(e)=>getValues('email',e.target.value)} value={value.email} ref={emails} required/>
          <div>{invalidEmail &&  <p className="control-error">invalid email</p>}</div>
         
        </div>

        <div className="control no-margin">
          <label htmlFor="password" >Password</label>
          <input id="password" type="password" name="password" onChange={(e)=>getValues('password',e.target.value)} value={value.password}  required/>
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat" type="reset">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}

