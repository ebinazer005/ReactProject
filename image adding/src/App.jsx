import { useRef, useState,useEffect } from 'react';

import Places from './components/Places.jsx';
import { AVAILABLE_PLACES } from './data.js';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import logoImg from './assets/logo.png';
import { sortPlacesByDistance } from './loc.js';

function App() {
  
  const selectedPlace = useRef();

  const [modelOpen,setModelOpen] = useState(false);
  const [pickedPlaces, setPickedPlaces] = useState([]);
  const [availablePlace, setAvailablePlace] = useState([]);

  useEffect(()=>{
    navigator.geolocation.getCurrentPosition((potition)=>{
     const sortedPlace =  sortPlacesByDistance(AVAILABLE_PLACES , potition.coords.latitude , potition.coords.longitude);
     setAvailablePlace(sortedPlace)
    })

  },[])


  function handleStartRemovePlace(id) {
    setModelOpen(true)
    selectedPlace.current = id;
  }

  function handleStopRemovePlace() {
   setModelOpen(false)
  }

  function handleSelectPlace(id) {
    setPickedPlaces((prevPickedPlaces) => {
      if (prevPickedPlaces.some((place) => place.id === id)) {
        return prevPickedPlaces;
      }
      const place = AVAILABLE_PLACES.find((place) => place.id === id);
      return [place, ...prevPickedPlaces];
    });
  }

  function handleRemovePlace() {
    setPickedPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current)
    );
    setModelOpen(false);
  }

  return (
    <>
      <Modal ref={modal} open={modelOpen}>
        
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        <Places
          title="I'd like to visit ..."
          fallbackText={'Select the places you would like to visit below.'}
          places={pickedPlaces}
          onSelectPlace={handleStartRemovePlace}
        />
        <Places
          title="Available Places"
          places={availablePlace}
          fallbackText="sorting place by distance"
          onSelectPlace={handleSelectPlace}
        />
      </main>
    </>
  );
}

export default App;
