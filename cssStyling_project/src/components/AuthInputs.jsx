import { useState } from 'react';
import Input from './Input_style';

export default function AuthInputs() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === 'email') {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div id="auth-inputs" className="w-full max-w-sm mx-auto p-8 m-0 rounded-lg shadow-md bg-gradient-to-b from-stone-700 to-stone-800">
      <div  className="mb-4">
        <p>

          {/* <Lable $validation={emailNotValid}>Email</Lable> */}
          <Input
            lable="Email"
            type="email"
            $passValidation={emailNotValid}
            // className={emailNotValid ? 'invalid' : undefined}
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
        </p>


        <p>
          <Input
            lable="Password"
            type="password"
            $validation={passwordNotValid}
            // className={passwordNotValid ? 'invalid' : undefined}
            onChange={(event) =>
              handleInputChange('password', event.target.value)
            }
          >
          </Input>
        </p>

   


      </div>
      <div className="actions">
        <button type="button" className="flex justify-end gap-4">
          Create a new account
        </button>

        <button className='px-4 py-4 font-semibold uppercase rounded text-stone-900 bg-amber-400 hover:bg-amber-500 md: hover:bg-amber-500' onClick={handleLogin}>Sign In</button>
      </div>
    </div>
  );
}
