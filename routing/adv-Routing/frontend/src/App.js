// Challenge / Exercise

// 1. Add five new (dummy) page components (content can be simple <h1> elements)
//    - HomePage
//    - EventsPage
//    - EventDetailPage
//    - NewEventPage
//    - EditEventPage
// 2. Add routing & route definitions for these five pages
//    - / => HomePage
//    - /events => EventsPage
//    - /events/<some-id> => EventDetailPage
//    - /events/new => NewEventPage
//    - /events/<some-id>/edit => EditEventPage
// 3. Add a root layout that adds the <MainNavigation> component above all page components
// 4. Add properly working links to the MainNavigation
// 5. Ensure that the links in MainNavigation receive an "active" class when active
// 6. Output a list of dummy events to the EventsPage
//    Every list item should include a link to the respective EventDetailPage
// 7. Output the ID of the selected event on the EventDetailPage
// BONUS: Add another (nested) layout route that adds the <EventNavigation> component above all /events... page components

import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import RootLayout from './page/RootLayout';
import HomePage from './page/home';
import EventsPage  from './page/Events';
import EventDetailPage from './page/EventDetailPage';
import NewEventPage from './page/NewEventPage';
import EditEventPage from './page/EditEventPage';
import EventsList from './components/EventsList'
import './index.css';
function App() {
  const router = createBrowserRouter([{
      path : '/',
      element : <RootLayout />,
      children : [
        {path : 'HomePage' , element : < HomePage />},
        {path : 'events/EventsPage' , element : < EventsPage />},
        {path : 'events/:EventDetailPageid' , element : < EventDetailPage />},
        {path : 'events/new' , element : < NewEventPage />},
        {path : 'events/:EditEventPageid' , element : < EditEventPage />}
      ]
  }
  ])
  return <div>
    <RouterProvider router={router} />
    <EventsList />
    <EventsPage />
  </div>;
}

export default App;
