import "./Home.css"
const Button = ({children,mode='filled',Icon}) => {

    let cssStyle=`button ${mode}-button`;

    if(Icon){
        cssStyle +=' '+ "icon-button";
    }



    return ( <>
        <button className={cssStyle}> {Icon && (<span className="button-icon">{<Icon />}</span>)}{children}</button>
    </> );
}
 
export default Button;