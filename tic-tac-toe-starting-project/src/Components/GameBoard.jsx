// import { useState } from "react";
// const listBlocks = [
//     [null, null, null],
//     [null, null, null],
//     [null, null, null]

// ];
const GameBoard = ({onSelectSquare,Board}) => {
    // let gameBorad =listBlocks;

    // for(const turn of turns){
    //     const {square,Player}=turn;
    //     const { row,col } =square;
    //     gameBorad[row][col]=Player;
    // }
    
    // const [gameBorad, setGameBorad] = useState(listBlocks);

    

    // function UpdateSymbol(rowIndex, colIndex) {
    //     setGameBorad((previosGameBord) => {
    //         const updateBoard = [...previosGameBord.map(innerArray => [...innerArray])];
    //         updateBoard[rowIndex][colIndex] = activePlayerSymbol;
    //         return updateBoard;

    //     });
    //     onSelectSquare();  
    // }
    return (
        <ol id="game-board">
            {Board.map((row, rowIndex) => (
                <li key={rowIndex}>

                    <ol>
                        {row.map((playerSymbol, colIndex) => (
                            <li key={colIndex}>
                                <button onClick={()=>onSelectSquare(rowIndex,colIndex)} disabled={playerSymbol !== null}>
                                    {playerSymbol}
                                    </button>
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    );
}

export default GameBoard; 