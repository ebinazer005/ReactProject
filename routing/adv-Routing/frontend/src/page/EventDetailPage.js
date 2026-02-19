import { useParams } from "react-router-dom";
const Dummy_data  = ([
    {
        id:1,
        title : 'id One',
        price :1233
    },
    {
        id:2,
        title : 'id two',
        price :1233
    },
    {
        id:3,
        title : 'id three',
        price :1233
    },
    {
        id:4,
        title : 'id four',
        price :1233
    },
    
])
const EventDetailPage = () => {
 const { EventDetailPageid } =useParams()
    const event_id = parseInt(EventDetailPageid,10); 
    console.log(event_id);

    const matchingId= Dummy_data.find((item) => item.id === event_id);


    return ( <>
        <h1>EventDetailPage id : {EventDetailPageid}</h1>
        {matchingId ? (
            <ul>
                <li>{matchingId.title}</li>
          <li>{matchingId.price}</li>
            </ul>
        ) : ( <p>No event found for this id.</p>)}        
    </> );
}
 
export default EventDetailPage;