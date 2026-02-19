import Player from './Components/Players'
import GameBoard from "./Components/GameBoard";
import { useState } from 'react';
import Log from './Components/Log';
import GameOver from './Components/GameOver';
import { WINNING_COMBINATIONS } from './Components/winning-combinations';


const listBlocks = [
   [null, null, null],
   [null, null, null],
   [null, null, null]

];

function deriverdActivePlayers(gameTurns){

   let currentPlayer='X';

   if(gameTurns.length > 0 && gameTurns[0].Player === 'X'){
      currentPlayer='O';
   }

   return currentPlayer;
}


function App() {
   const [gameTurns,setGameTurns] = useState([]);
   //const[activePlayer,setActivePlayer]=useState('X');
   const [Players,setPlayers] =useState({
      X:'Player 1',
      O:'Player 2',
   });
  
   const activePlayer=deriverdActivePlayers(gameTurns);


   const gameBorad =[...listBlocks.map((array)=>[...array])] ;

   for(const turn of gameTurns){
       const {square,Player}=turn;
       const { row,col } =square;
       gameBorad[row][col]=Player;
   }

let winner=null;
   for(let winning of WINNING_COMBINATIONS ){
      const firstSqureSymbol = gameBorad[winning[0].row][winning[0].column];
      const secondSqureSymbol= gameBorad[winning[1].row][winning[1].column];
      const thirdSqureSymbol= gameBorad[winning[2].row][winning[2].column];

      if(firstSqureSymbol && firstSqureSymbol === secondSqureSymbol && firstSqureSymbol ===  thirdSqureSymbol){
         winner = Players[firstSqureSymbol];
      }
   }

   const hasDraw=gameTurns.length === 9 && !winner;   
   function handelSelectSquare(rowIndex,colIndex){
      //setActivePlayer((currntPlayer)=>currntPlayer === 'X' ? 'O' : 'X');
      setGameTurns(preTurns => {
         const currentPlayer=deriverdActivePlayers(preTurns);

         const updatedTurns = [{ square : {row : rowIndex,col : colIndex}
         ,Player:currentPlayer }, ...preTurns,];

         return updatedTurns;
      });
   }

   function handleReStart(){
      setGameTurns([]);
   }

   function hanlePlayerName(symbol,newName){
      setPlayers(prePlayer => {
         return{
            ...prePlayer,
            [symbol]:newName
         }
      });
   }
 return (  
 <main>
    <> 
    <div id="game-container">
      <ol id="players" className="highlight-player"> 
          <Player symbol='X' name="Player 1" isActive={activePlayer === 'X' } onChangeName={hanlePlayerName} />     
          <Player symbol='O' name="Player 2" isActive={activePlayer === 'O' } onChangeName={hanlePlayerName} /> 
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} restart={handleReStart}/>}
         <GameBoard onSelectSquare={handelSelectSquare} Board={gameBorad}/>
    </div>
    <Log turns={gameTurns} />
       
     
    </>
 </main>
    
  )
}

export default App

