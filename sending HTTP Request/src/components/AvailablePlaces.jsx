import Places from './Places.jsx';
import { useState, useEffect } from 'react';
import Error from './Error.jsx';
import { sortPlacesByDistance } from '../loc.js';
export default function AvailablePlaces({ onSelectPlace }) {

  const [data, setData] = useState([]);
  const [isloading, setLoading] = useState(false);
  const [error, setGetError] = useState();



  useEffect(() => {
    const fetchDAta = (async () => {
      setLoading(true)

      try {
        const responce = await fetch('http://localhost:3000/places');
        const resData = await responce.json();

        if (!responce.ok) {
          throw new Error('faild to fetch a place');
        }

        navigator.geolocation.getCurrentPosition((position) => {

          const sortedPlace = sortPlacesByDistance(resData.places, position.coords.latitude, position.coords.longitude);
          setData(sortedPlace);
          setLoading(false);
        })
      }

      catch (error) {
        setGetError(error);
      }

    })
     
    fetchDAta()
  }, [])

  if (error) {
    return <Error title="Error Occurred" message={error.message} />;
  }



  return (
    <Places
      title="Available Places"
      places={data}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
      loadingStatus={isloading}
      loading='loding ....'
    />
  );
}
