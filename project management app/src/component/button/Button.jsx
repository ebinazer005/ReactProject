const Button = ({ children ,...props}) => {

   
    
    return ( 
    <div>
        <button className="bg-stone-700  px-4 py-2 rounded-md text-stone-400  hover:bg-stone-600 hover:text-stone-100 mb-4" {...props} >{children}</button>
    </div>
    )
}
 
export default Button;