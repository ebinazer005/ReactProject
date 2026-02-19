import Player from './components/Player.jsx';
import Card from './components/Card.jsx';

function App() {
  return (
    <>
      <Player />
        <div id ="challenges">
            <div className="challenge">
                <Card  heading="EASY" time= {1} bnt="Chellange"/> 
              </div>
               <div className="challenge">
                <Card  heading="NOT EASY" time= {5} bnt="Chellange"/> 
              </div>
        </div>

        <div id ="challenges">
            <div className="challenge">
                <Card  heading="GETTING TOUGH" time={10} bnt="Chellange"/> 
              </div>
               <div className="challenge">
                <Card  heading="PROS ONLY" time={15}  bnt="Chellange"/> 
              </div>
        </div>

       
      
      <div id="challenges"></div>
    </>
  );
}

export default App;
