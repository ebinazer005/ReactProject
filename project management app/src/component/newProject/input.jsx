const Input = ({textarea ,Style, lable , ...props}) => {
    return ( <>
    <p className="felx flex-col gap-1 my-4">
        <label className="text-sm font-bold uppercase text-stone-500">{lable}</label>
        {textarea ? <textarea className={Style} {...props} /> : <input className={Style}  {...props}/>}
    </p>
    
    </> );
}
 
export default Input;