import Style from 'styled-components';
const  Input= ({lable, ...props}) => {

    const Lable =Style.label`
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: ${(props)=>(props.$validation ? '#f87171' : props.$passLable ?  '#f87171' :'#6b7280')};
    `;
    
    const Input =Style.input` 
      width: 100%;
      padding: 0.75rem 1rem;
      line-height: 1.5;
      background-color:${(props)=>(props.$validation ? '#f87171': props.$passValidation ? '#f87171': '#d1d5db')} ;
      color: #374151;
      border: 1px solid transparent;
      border-radius: 0.25rem;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
    `
    return ( 
        <p>
            <Lable>{lable}</Lable>
            <Input {...props}></Input>
        </p>
     );
}
 
export default Input ;