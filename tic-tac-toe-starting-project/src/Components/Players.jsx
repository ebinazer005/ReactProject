import { useState } from "react";
const Player = (popes) => {

  const [isEdite, SetisEdite] = useState(false);
  const [inputText, setInputText] = useState(popes.name);

  function Edit() {
    // SetisEdite( isEdite ? false : true);----->we can do like this but usding a functiokn is a best practise 
    // SetisEdite(!isEdite) ----> it also work  (!) always return the true value (use functuion the is best practice)
     SetisEdite((switchValue)=>!switchValue); //---> (switchValue) get the value (isEdite) autometically by react
    if(isEdite){
      popes.onChangeName(popes.symbol,inputText);
    }
     
    }

  function TextSave(event){  //---> (event) it pass all elements insaid the input( type="text" 
  // required value={inputText}  onChange={TextSave} className="player input") like this
  setInputText(event.target.value); //here from (event) we use (target) to focuse on the (value)
   
  }


  let PlayerName = <span className="player-name">{inputText}</span>
  let button="Edit";
  if (isEdite) {
    PlayerName = <input type="text" required value={inputText} onChange={TextSave} className="player input" />;
    button="save";
  }

  
  return (
   <li className={popes.isActive ? 'active' : undefined}>
        <span className="Player">
        {PlayerName}
        <span className=".player-symbol">{popes.symbol}</span>
        <button onClick={Edit}>{button}</button>
      </span>
    </li>
    )
}

export default Player;