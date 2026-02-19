const InputComponent = ({children,htmlFor,...props}) => {
    return ( <>
    <div className="control-row">
        <div className="control">
            <label htmlFor={htmlFor}>{children}</label>
            <input {...props} />
        </div>
    </div>
       
    </> );
}
 
export default InputComponent;